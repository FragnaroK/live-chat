import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ChatMessage, ChatUser } from "@Types/common";
import ChatApi from "@Class/ChatApi";
import Logger from "node-logger-web";
import AppError, { ErrorCode } from "@Class/Error";

interface ChatServiceOptions {
	disableFetch?: boolean;
}

interface ChatServiceReturn {
	messages: ChatMessage[];
	isServerUp: boolean;
	sendMessage: (message: string, onSent: () => void) => Promise<void>;
}

const log = new Logger("Hook<useChatService>", import.meta.env.VITE_LOGGING === "true");

export default function useChatService(user: ChatUser, opt: ChatServiceOptions = {}): ChatServiceReturn {
	const chatApi = useMemo(() => new ChatApi(import.meta.env.VITE_API_URL, user), [user]);
	const queryClient = useQueryClient();

	// Use TanStack Query to fetch messages.
	const {
		data: messagesData,
		refetch,
		isSuccess,
		// You can also handle errors with useQuery's error state.
	} = useQuery({
		queryKey: ["messages"],
		queryFn: () => chatApi.getAllMessages(),
		enabled: !opt.disableFetch,
	});

	// Derive messages from the query cache.
	const messages = messagesData ?? [];

	// Track if the server is up (e.g. based on a successful fetch).
	const [isServerUp, setIsServerUp] = useState(false);
	// We'll still hold a reference to the socket instance to disconnect on unmount.
	const [, setSocket] = useState<ReturnType<typeof chatApi.streamMessages> | null>(null);

	// Initialize the socket message stream.
	const initMessageStream = () => {
		const socketInstance = chatApi.streamMessages({
			onMessage: (newMessage) => {
				log.d("New message received via Socket.IO:", newMessage);
				// Instead of updating local state, update the cached messages.
				queryClient.setQueryData<ChatMessage[]>(["messages"], (prev = []) => [newMessage, ...prev]);
			},
		});
		setSocket(socketInstance);
		return socketInstance;
	};

	const sendMessage = async (message: string, onSent: () => void = () => {}) => {
		await chatApi.sendMessage(message, onSent).catch((error) => {
			throw new AppError(ErrorCode.APP_ERROR, "Could not send message", {
				data: error,
				logger: log,
			});
		});
	};

	useEffect(() => {
		if (opt.disableFetch) return;

		// Start the socket stream and refetch messages on mount.
		const socketInstance = initMessageStream();
		refetch();

		return () => {
			socketInstance.disconnect();
			setSocket(null);
		};
	}, [opt.disableFetch, refetch]);

	useEffect(() => {
		// When the query succeeds, mark the server as up.
		if (isSuccess) {
			setIsServerUp(true);
		}
	}, [isSuccess]);

	return { messages, sendMessage, isServerUp };
}

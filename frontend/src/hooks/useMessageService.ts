import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ChatUser, ChatMessage } from "@Types/common";
import { MessageService } from "@Lib/api/services";
import { Socket } from "socket.io-client";
import Logger from "node-logger-web";
import AppError from "@Class/Error";

interface MessageServiceOptions {
	disableFetch?: boolean;
}

interface MessageServiceReturn {
	messages: ChatMessage[];
	isServerUp: boolean;
	sendMessage: (message: string, onSent?: () => void) => Promise<void>;
}

const log = new Logger("Hook<useMessageService>", import.meta.env.VITE_LOGGING === "true");

export default function useMessageService(user: ChatUser, opt: MessageServiceOptions = {}): MessageServiceReturn {
	const messageService = useMemo(() => new MessageService(), []);
	const queryClient = useQueryClient();

	const {
		data: messagesData,
		refetch,
		isSuccess,
	} = useQuery({
		queryKey: ["messages", user?.userId],
		queryFn: () => messageService.getAllMessages(user),
		enabled: !opt.disableFetch && !!user,
	});

	const messages = messagesData ?? [];
	const [isServerUp, setIsServerUp] = useState(false);
	const [, setSocket] = useState<Socket | null>(null);

	const initMessageStream = () => {
		const socketInstance = messageService.streamMessages(user, {
			onMessage: (newMessage) => {
				log.d("New message received via Socket.IO:", newMessage);
				queryClient.setQueryData<ChatMessage[]>(["messages", user?.userId], (prev = []) => [newMessage, ...prev]);
			},
		});

		setSocket(socketInstance);
		return socketInstance;
	};

	const sendMessage = async (message: string, onSent?: () => void) => {
		try {
			await messageService.sendMessage(message, user, onSent);
		} catch (error) {
			throw new AppError("APP_ERROR", "Could not send message", {
				data: error,
				logger: log,
			});
		}
	};

	useEffect(() => {
		if (opt.disableFetch || !user) return;

		const socketInstance = initMessageStream();
		refetch();

		return () => {
			socketInstance.disconnect();
			setSocket(null);
		};
	}, [opt.disableFetch, user?.userId, refetch]);

	useEffect(() => {
		if (isSuccess) {
			setIsServerUp(true);
		}
	}, [isSuccess]);

	return { messages, sendMessage, isServerUp };
}

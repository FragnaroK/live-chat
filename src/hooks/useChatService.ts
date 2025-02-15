import { useEffect, useMemo, useState } from "react";
import { ChatMessage, ChatUser } from "@Types/common";
import ChatApi from "@App/classes/ChatApi";
import { isEqual } from "@Util/isEqual";
import Logger from "node-logger-web";
import AppError, { ErrorCode } from "@App/classes/Error";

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

	const [messages, setMessages] = useState<ChatMessage[]>([]);
	const [isServerUp, setIsServerUp] = useState(false);
	const [, setSocket] = useState<ReturnType<typeof chatApi.streamMessages> | null>(null);

	const initMessageStream = () => {
		const socketInstance = chatApi.streamMessages({
			onMessage: (newMessage) => {
				log.d("New message received via Socket.IO:", newMessage);
				setMessages((prevMessages) => [newMessage, ...prevMessages]);
			},
		});

		setSocket(socketInstance);
		return socketInstance;
	};

	const fetchMessages = async () => {
		try {
			const data = await chatApi.getAllMessages();
			setIsServerUp(true);
			log.d("Messages retrieved:", data);
			setMessages((prevMessages) => (isEqual(prevMessages, data) ? prevMessages : data));
		} catch (error) {
			throw new AppError(ErrorCode.APP_ERROR, "Could not fetch messages", {
				data: error,
				logger: log,
			});
		}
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

		const socketInstance = initMessageStream();
		fetchMessages();

		return () => {
			socketInstance.disconnect();
			setSocket(null);
		};
	}, [opt.disableFetch]);

	return { messages, sendMessage, isServerUp };
}

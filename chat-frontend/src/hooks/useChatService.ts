import { useMemo, useState } from "react";
import { ChatMessage, ChatUser } from "../types";
import ChatApi from "../services/ChatApi";
import { isEqual } from "../utils/isEqual";
import useMountEffect from "./useMountEffect";
import Logger from "node-logger-web";

interface ChatServiceOptions {
	disableFetch?: boolean;
}

const log = new Logger("Hook<useChatService>", import.meta.env.DEV);

export default function useChatService(user: ChatUser, opt: ChatServiceOptions = {}) {
	const chatApi = useMemo(() => new ChatApi(import.meta.env.VITE_API_URL, user), [user]);

	const [messages, setMessages] = useState<ChatMessage[]>([]);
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
			setMessages((prevMessages) => (isEqual(prevMessages, data) ? prevMessages : data));
		} catch (error) {
			log.e("Error fetching messages:", error);
		}
	};

	const sendMessage = async (message: string, onSent: () => void = () => {}) => {
		try {
			await chatApi.sendMessage(message, onSent);
		} catch (error) {
			log.e("Error sending message:", error);
		}
	};

	useMountEffect(() => {
		if (opt.disableFetch) return;

		const socketInstance = initMessageStream();
		fetchMessages();

		return () => {
			socketInstance.disconnect();
			setSocket(null);
		};
	}, [opt.disableFetch]);

	return { messages, sendMessage };
}

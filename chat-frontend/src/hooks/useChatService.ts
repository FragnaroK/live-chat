import { useEffect, useState } from "react";
import { ChatMessage, ChatUser } from "../types";
import { isEqual } from "../utils/isEqual";
import { io, Socket } from "socket.io-client";

interface ChatServiceOptions {
	disableFetch?: boolean;
}

export default function useChatService(user: ChatUser, opt: ChatServiceOptions = {}) {
	const API = `${import.meta.env.VITE_API_URL}/${import.meta.env.VITE_API_MSG_ENDPOINT}`;
	const SOCKET_URL = import.meta.env.VITE_API_SOCKET; // Define the Socket.IO URL

	const [messages, setMessages] = useState<ChatMessage[]>([]);
	const [socket, setSocket] = useState<Socket | null>(null);

	// Initialize the Socket.IO connection
	const initializeSocket = () => {
		const newSocket = io(SOCKET_URL);
		setSocket(newSocket);

		newSocket.on("connect", () => {
			console.log("Connected to message stream through socket");
		});

		newSocket.on("disconnect", () => {
			console.log("Disconnected from message stream socket");
		});

		newSocket.on("newMessage", (newMessage: ChatMessage) => {
			console.log("New message received via Socket.IO:", newMessage);
			setMessages((prevMessages) => [...prevMessages, newMessage]);
		});

		return newSocket;
	};

	// Fetch messages from the API (for initial load)
	const fetchMessages = async () => {
		try {
			console.debug("Environment:", import.meta.env, import.meta.env.DEV);
			console.log(`Fetching messages from ${API}`);

			const response = await fetch(API);
			const data = await response.json();

			if (!isEqual(messages, data)) {
				setMessages(data);
			}
		} catch (error) {
			console.error("Error fetching messages:", error);
		}
	};

	// Send a new message via POST request
	const sendMessage = async (message: string) => {
		if (!message.trim()) return;

		const newMessage: Omit<ChatMessage, "_id" | "timestamp"> = {
			user,
			message,
		};

		try {
			const response = await fetch(API, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(newMessage),
			});

			if (!response.ok) {
				throw new Error("Network response was not ok");
			}
		} catch (error) {
			console.error("Error sending message:", error);
		}
	};

	// Handle side effects
	useEffect(() => {
		if (opt.disableFetch) return;

		const socketInstance = initializeSocket();
		fetchMessages();

		return () => {
			socketInstance.disconnect();
			setSocket(null);
		};
	}, [opt.disableFetch, SOCKET_URL]);

	return { messages, sendMessage };
}

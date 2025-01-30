import { io } from "socket.io-client";
import { ChatMessage, ChatUser } from "../types";
import Logger from "node-logger-web";

interface IStreamMessagesEvents {
	onMessage: (message: ChatMessage) => void;
}

const log = new Logger('Class<ChatApi>', import.meta.env.DEV);

export default class ChatApi {
	private readonly endpoint = {
		chat: {
			users: "chat/users",
			messages: "chat/messages",
		},
	};

	constructor(public readonly url: string, public user?: ChatUser | null) {}

	private readonly queryOptions = (method: string, body?: BodyInit, userId?: string): RequestInit => {
		const headers: HeadersInit = { "x-user-id": this.user?.userId ?? userId ?? "" };
	
		if (method === "GET") {
			return { headers };
		}
	
		if (method === "POST" && body) {
			return {
				method,
				headers: { ...headers, "Content-Type": "application/json" },
				body,
			};
		}
	
		return { method, headers };
	};
	

	private readonly query = (uri: string, method: string, data?: string, userId?: string): Promise<Response> => {
		log.d(`Request to ${uri}`, method, this.queryOptions(method, data, userId))
		return fetch(uri, this.queryOptions(method, data, userId))
	};

	getAllMessages = async () => {
		try {
			const queryURL = `${this.url}/${this.endpoint.chat.messages}`;
			log.d(`Fetching messages from ${queryURL}`);
			const response = await this.query(queryURL, "GET");
			return await response.json();
		} catch (error) {
			log.e("Error fetching messages:", error);
		}
	};

	sendMessage = async (message: string, onSent: () => void = () => {}) => {
		if (!message.trim() || !this.user) return log.e("User or message missing!");

		const url = `${this.url}/${this.endpoint.chat.messages}`;
		const newMessage: Omit<ChatMessage, "_id" | "timestamp"> = {
			user: this.user,
			message,
		};

		try {
			const response = await this.query(url, "POST", JSON.stringify(newMessage));
			if (!response.ok) throw new Error("Network response was not ok"); else onSent();
		} catch (error) {
			log.e("Error sending message:", error);
		}
	};

	streamMessages({ onMessage }: IStreamMessagesEvents) {
		if (!this.user) throw new Error("User not available");

		const socketURL = `${this.url}/${this.endpoint.chat.messages}`;
		const socket = io(socketURL, { query: { userId: this.user.userId } });

		socket.on("connect", () => {
			log.d("Connected to message stream through socket");
		});

		socket.on("disconnect", () => {
			log.d("Disconnected from message stream socket");
		});

		socket.on("newMessage", (newMessage: ChatMessage) => {
			onMessage(newMessage);
		});

		return socket;
	}

	fetchUser = async (userId: string): Promise<ChatUser | null> => {
		try {
			const queryURL = `${this.url}/${this.endpoint.chat.users}/${userId}`;
			log.d(`Fetching user from ${queryURL}`);

			const response = await this.query(queryURL, "GET", undefined, userId);
			if (!response.ok) throw new Error("Network response was not ok");

			return await response.json();
		} catch (error) {
			log.e("Error fetching user:", error);
			throw new Error("Error fetching user");
		}
	};

	createUser = async (username: string, color: string): Promise<ChatUser | undefined | null> => {
		if (!username || !color) return;

		const queryURL = `${this.url}/${this.endpoint.chat.users}`;
		const newUser = { username, color };

		try {
			const response = await this.query(queryURL, "POST", JSON.stringify(newUser));
			if (!response.ok) throw new Error("Network response was not ok");

			return await response.json();
		} catch (error) {
			log.e("Error creating user:", error);
		}
	};
}

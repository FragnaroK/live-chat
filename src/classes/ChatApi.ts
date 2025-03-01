import { io } from "socket.io-client";
import { ChatMessage, ChatUser } from "@Types/common";
import Logger from "node-logger-web";
import AppError, { ErrorCode, ErrorType } from "@App/classes/Error";
import getEnv from "@Util/getEnv";

type QueryMethod = "GET" | "POST";

interface IStreamMessagesEvents {
	onMessage: (message: ChatMessage) => void;
}

const log = new Logger("Class<ChatApi>", getEnv("LOGGING", import.meta.env.VITE_LOGGING) === "true");

export default class ChatApi {
	private readonly endpoint = {
		root: "chat",
		chat: {
			users: "chat/users",
			messages: "chat/messages",
		},
	};

	constructor(public readonly url: string, public user?: ChatUser | null) {}

	private readonly queryOptions = (method: QueryMethod, body?: BodyInit, userId?: string): RequestInit => {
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

	private readonly query = async (
		uri: string,
		method: QueryMethod,
		data?: string,
		userId?: string
	): Promise<Response> => {
		try {
			const queryParams = this.queryOptions(method, data, userId);
			const response = await fetch(uri, queryParams);
			log.d(`Request to ${uri}`, method, queryParams);

			// Check if the response is undefined (possible CORS issue)
			// if (!response) {
			// 	throw new AppError(ErrorCode.REQUEST_ERROR, "CORS error: No response received", {
			// 		data: { uri, method, queryParams },
			// 		logger: log,
			// 		type: ErrorType.CORS,
			// 	});
			// }

			if (!response.ok) {
				const status = response.status;
				const errorType = response.statusText ?? "Unknown Error";

				throw new AppError(ErrorCode.REQUEST_ERROR, `Request failed with status ${status} (${errorType})`, {
					data: { status, response, queryParams },
					logger: log,
					status
				});
			}

			return response;
		} catch (error) {
			// Check for a CORS-related error (fetch may throw a TypeError)
			if (error instanceof TypeError && error.message.includes("fetch") && error.stack?.includes('TypeError')) {
				log.e("CORS ERROR", { error, uri });

				throw new AppError(ErrorCode.REQUEST_ERROR, `CORS error: Could not fetch ${uri}`, {
					data: error,
					logger: log,
					type: ErrorType.CORS,
					status: 401
				});
			}

			throw new AppError(ErrorCode.REQUEST_ERROR, `Request to ${uri} failed`, {
				data: error,
				logger: log
			});
		}
	};

	getAllMessages = async () => {
		try {
			const queryURL = `${this.url}/${this.endpoint.chat.messages}`;
			log.d(`Fetching messages from ${queryURL}`);
			const response = await this.query(queryURL, "GET");
			const messages = await response.json();
			log.d("All messages fetched", messages);
			return await messages;
		} catch (error) {
			throw new AppError(ErrorCode.API_ERROR, "Could not fetch messages", {
				data: error,
				logger: log,
			});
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
			await this.query(url, "POST", JSON.stringify(newMessage));
			onSent();
		} catch (error) {
			throw new AppError(ErrorCode.API_ERROR, "Could not send message", {
				data: error,
				logger: log,
			});
		}
	};

	streamMessages({ onMessage }: IStreamMessagesEvents) {
		try {
			if (!this.user) {
				throw new AppError(ErrorCode.MISSING_VALUE, "User not available", {
					logger: log,
				});
			}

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
		} catch (error) {
			throw new AppError(ErrorCode.API_ERROR, "Could not connect to socket", {
				data: error,
				logger: log,
			});
		}
	}

	fetchUser = async (userId: string): Promise<ChatUser> => {
		try {
			const queryURL = `${this.url}/${this.endpoint.chat.users}/${userId}`;
			log.d(`Fetching user from ${queryURL}`);
			const response = await this.query(queryURL, "GET", undefined, userId);
			return await response.json();
		} catch (error) {
			throw new AppError(ErrorCode.API_ERROR, "Could not fetch user", {
				data: error,
				logger: log,
			});
		}
	};

	createUser = async (username: string): Promise<ChatUser> => {
		if (!username) throw new AppError(ErrorCode.MISSING_VALUE, "Username is missing", { logger: log });

		const queryURL = `${this.url}/${this.endpoint.chat.users}`;

		log.d("Creating user: ", username);

		try {
			const response = await this.query(queryURL, "POST", JSON.stringify({ username }));
			return await response.json();
		} catch (error) {
			throw new AppError(ErrorCode.API_ERROR, "Could not create user", {
				data: error,
				logger: log,
			});
		}
	};
}

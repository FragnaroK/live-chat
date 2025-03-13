import { io } from "socket.io-client";
import { ChatMessage, ChatUser, ChatUserCredentials, NewChatMessage } from "@Types/common";
import Logger from "node-logger-web";
import AppError, { ErrorCode, ErrorType } from "@App/classes/Error";
import getEnv from "@Util/getEnv";

type QueryMethod = "GET" | "POST";
type QueryReasonHeader = "NEW" | "QUERY";
type QueryHeader = { "x-user-id": string } & HeadersInit;

type CredentialsFunction = (user?: ChatUserCredentials) => Promise<ChatUser>;

interface IStreamMessagesEvents {
	onMessage: (message: ChatMessage) => void;
}

const API = {
	path: "/chat",
	basename: "/chat",
	USERS: {
		path: "/chat/users",
		basename: "/users",
		LOGIN: {
			basename: "/login",
			path: "/chat/users/login",
		},
		SIGNUP: {
			basename: "/join",
			path: "/chat/users/join",
		},
		USER_EXIST: {
			basename: "/user_exist",
			path: "/chat/users/user_exist",
		},
	},
	MESSAGES: {
		basename: "/messages",
		path: "/chat/messages",
	},
} as const;

const log = new Logger("Class<ChatApi>", getEnv("LOGGING", import.meta.env.VITE_LOGGING) === "true");

export default class ChatApi {
	constructor(public user?: ChatUser | null) {}

	private static readonly url = getEnv("API_URL", import.meta.env.VITE_API_URL);
	private readonly uri = (path: string) => `${ChatApi.url}${path}`;

	// Create query options for fetch function
	private readonly queryOptions = (
		method: QueryMethod,
		body?: BodyInit,
		reason: QueryReasonHeader = "QUERY",
	): RequestInit => {
		const headers: QueryHeader = {
			"x-user-id": this.user?.userId ?? "",
			"x-query-reason": reason,
			Authorization: `Bearer ${this.user?.token ?? ""}`,
		};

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
		path: string,
		method: QueryMethod,
		data?: string,
		reason?: QueryReasonHeader,
	): Promise<Response> => {
		const uri = this.uri(path);

		// Avoid query creation if user is not available and is not a login/signin query
		if (reason === "QUERY" && !this.user)
			throw new AppError(ErrorCode.MISSING_VALUE, "User not assigned", {
				data: { uri, method, data, reason },
				logger: log,
			});

		try {
			const queryParams = this.queryOptions(method, data, reason);
			const response = await fetch(uri, queryParams);
			log.d(`Request to ${uri}`, method, queryParams);

			if (!response.ok) {
				const status = response.status;
				const errorType = response.statusText ?? "Unknown Error";

				throw new AppError(ErrorCode.REQUEST_ERROR, `Request failed with status ${status} (${errorType})`, {
					data: { status, response, queryParams },
					logger: log,
					status,
					type: response.type === "cors" ? "CORS" : "DEFAULT",
				});
			}

			return response;
		} catch (error) {
			// Check for a CORS-related error (fetch may throw a TypeError)
			if (
				(AppError.isError(error) && error.options?.type === "CORS") ||
				(error instanceof TypeError && error.message.includes("fetch") && error.stack?.includes("TypeError"))
			) {
				log.e("CORS ERROR", { error, uri });

				throw new AppError(ErrorCode.REQUEST_ERROR, `CORS error: Could not fetch ${uri}`, {
					data: error,
					logger: log,
					type: ErrorType.CORS,
					status: 401,
				});
			}

			// If not cors error, throw a normal request error
			throw new AppError(ErrorCode.REQUEST_ERROR, `Request to ${uri} failed`, {
				data: error,
				logger: log,
			});
		}
	};

	readonly getAllMessages = async () => {
		try {
			const response = await this.query(API.MESSAGES.path, "GET"),
				messages = await response.json();
			log.d("All messages fetched", messages);
			return await messages;
		} catch (error) {
			throw new AppError(ErrorCode.API_ERROR, "Could not fetch messages", {
				data: error,
				logger: log,
			});
		}
	};

	readonly sendMessage = async (message: string, onSent: () => void = () => {}) => {
		if (!message.trim() || !this.user) return log.e("User or message missing!");

		const newMessage: NewChatMessage = {
			user: this.user,
			message,
		};

		try {
			await this.query(API.MESSAGES.path, "POST", JSON.stringify(newMessage));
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
				throw new AppError(ErrorCode.MISSING_VALUE, "User not available", { logger: log });
			}

			// Pass both the userId and token as query parameters so the server can verify them.
			const socket = io(this.uri(API.MESSAGES.path), {
				query: {
					userId: this.user.userId,
					token: `Bearer ${this.user.token}`,
				},
			});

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

	readonly login: CredentialsFunction = async (credentials) => {
		if (!credentials) return;

		try {
			log.d("LogIn user", credentials.username);
			const response = await this.query(API.USERS.LOGIN.path, "POST", JSON.stringify(credentials), "NEW");
			return await response.json();
		} catch (error) {
			throw new AppError(ErrorCode.API_ERROR, "Could not login user", {
				data: error,
				logger: log,
			});
		}
	};

	readonly createUser: CredentialsFunction = async (credentials) => {
		if (!credentials) throw new AppError(ErrorCode.MISSING_VALUE, "Credentials missing", { logger: log });

		log.d("Creating user: ", credentials.username);

		try {
			const response = await this.query(API.USERS.SIGNUP.path, "POST", JSON.stringify(credentials), "NEW");
			return await response.json();
		} catch (error) {
			throw new AppError(ErrorCode.API_ERROR, "Could not create user", {
				data: error,
				logger: log,
			});
		}
	};

	readonly usernameExists: (username: string) => Promise<boolean> = async (username: string) => {
		if (!username.trim()) return true;

		log.d("Checking username existence", username);

		try {
			const response = await this.query(`${API.USERS.USER_EXIST.path}?username=${username}`, "GET");
			const data = await response.json();
			return data.exists;
		} catch (error) {
			throw new AppError(ErrorCode.API_ERROR, "Could not check username", {
				data: error,
				logger: log,
			});
		}
	};

	private static validUsernameRegex = /^[a-zA-Z0-9_\-\.]+$/;
	static readonly isValidUsername = (username: string, minLength: number, maxLength: number): boolean => {
		return username.length >= minLength && username.length <= maxLength && this.validUsernameRegex.test(username);
	};
}

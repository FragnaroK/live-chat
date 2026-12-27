import { ChatUser, ChatUserCredentials } from "@App/types/common";
import AppError from "@Class/Error";
import Logger from "node-logger-web";
import { getEnv } from "@Lib/utils";
import ApiClient from "../api";
import API from "../endpoints";
import { Values } from "@App/lib/constants";

const log = new Logger("Class<UserService>", getEnv("LOGGING", import.meta.env.VITE_LOGGING) === "true");

export default class UserService {
	private static validUsernameRegex = /^[a-zA-Z0-9_\-\.]+$/;

	constructor(private api: ApiClient = new ApiClient()) {}

	async login(credentials?: ChatUserCredentials): Promise<ChatUser> {
		try {
			if (!this.validateCredentials(credentials)) {
				throw new AppError("INVALID_VALUE", "Invalid credentials", { logger: log });
			}

			log.d("Login user", credentials.username);
			return await this.api.post<ChatUser>(API.USERS.LOGIN.path, credentials, {
				headers: { "x-query-reason": "NEW" },
				body: JSON.stringify(credentials),
			});
		} catch (error) {
			if (AppError.isError(error)) throw error;
			
			throw new AppError("API_ERROR", "Could not login user", {
				data: error,
				logger: log,
			});
		}
	}

	async createUser(credentials?: ChatUserCredentials): Promise<ChatUser> {
		try {
			if (!this.validateCredentials(credentials)) {
				throw new AppError("INVALID_VALUE", "Invalid credentials", { logger: log });
			}

			log.d("Creating user:", credentials.username);

			return await this.api.post<ChatUser>(API.USERS.SIGNUP.path, undefined, {
				headers: { "x-query-reason": "NEW" },
				body: JSON.stringify(credentials),
			});
		} catch (error) {
			throw new AppError("API_ERROR", "Could not create user", {
				data: error,
				logger: log,
			});
		}
	}

	async usernameExists(username: string): Promise<boolean> {
		if (!username.trim()) return true;

		log.d("Checking username existence", username);

		try {
			const data = await this.api.get<{ exists: boolean }>(
				`${API.USERS.USER_EXIST.path}?username=${encodeURIComponent(username)}`,
				undefined,
				{ headers: { "x-query-reason": "QUERY" } },
			);
			return data.exists;
		} catch (error) {
			throw new AppError("API_ERROR", "Could not check username", {
				data: error,
				logger: log,
			});
		}
	}

	isValidUsername(username: string): boolean {
		return (
			username.length >= Values.Username.MIN_LENGTH &&
			username.length <= Values.Username.MAX_LENGTH &&
			UserService.validUsernameRegex.test(username)
		);
	}

	validateCredentials(credentials?: ChatUserCredentials): credentials is ChatUserCredentials {
		if (!credentials) throw new AppError("MISSING_VALUE", "Credentials missing", { logger: log });
		if (!credentials.username) throw new AppError("MISSING_VALUE", "Username missing", { logger: log });
		if (!credentials.password && !credentials.token)
			throw new AppError("MISSING_VALUE", "Password missing", { logger: log });
		if (!this.isValidUsername(credentials.username))
			throw new AppError("INVALID_VALUE", "Invalid username format", { logger: log });

		return true;
	}

	async refreshToken(user: ChatUser): Promise<ChatUser> {
		if (!user || !user.userId) {
			throw new AppError("MISSING_VALUE", "User data missing", { logger: log });
		}

		try {
			return await this.api.post<ChatUser>(`${API.USERS.path}/refresh`, user, {
				headers: { "x-query-reason": "NEW" },
			});
		} catch (error) {
			throw new AppError("API_ERROR", "Could not refresh token", {
				data: error,
				logger: log,
			});
		}
	}
}

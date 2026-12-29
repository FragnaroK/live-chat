import AppError from "@App/classes/Error";
import { ChatUser, ChatUserCredentials } from "@App/types/common";
import { getEnv } from "@Lib/utils";
import API, { getApiPath } from "./endpoints";

export type QueryReasonHeader = "NEW" | "QUERY";
export type QueryHeader = {
	"x-user-id"?: string;
	"x-query-reason"?: QueryReasonHeader;
} & HeadersInit;
export type RequestOptions = RequestInit & {
	headers: QueryHeader;
};

export default class ApiClient {
	constructor(private readonly baseUrl: string = getEnv("API_URL", import.meta.env.VITE_API_URL)) {}

	async get<T>(path: string, user?: ChatUser | ChatUserCredentials, options?: RequestOptions): Promise<T> {
		return this.request<T>("GET", path, user, options);
	}

	async post<T>(path: string, user?: ChatUser | ChatUserCredentials, options?: RequestOptions): Promise<T> {
		return this.request<T>("POST", path, user, options);
	}

	async health(): Promise<{ status: string }> {
		try {
			const response = await fetch(`${this.baseUrl}/${API.HEALTH.path}`, {
				method: 'GET',
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
					"x-query-reason": "QUERY",
				},
			});

			this.handleResponseError(response);
			return response.json();
		} catch (error) {
			throw this.createErrorFromException(error);
		}
	}

	url(path: string): string {
		return `${this.baseUrl}${getApiPath(path)}`;
	}

	private getHeaderAuth(user?: ChatUser | ChatUserCredentials): QueryHeader | {} {
		return user
			? {
					"x-user-id": user.userId,
					Authorization: `Bearer ${user.token}`,
			  }
			: {};
	}

	private async request<T>(method: string, path: string, user?: ChatUser | ChatUserCredentials, options?: RequestOptions): Promise<T> {
		try {
			const response = await fetch(this.url(path), {
				method,
				...options,
				headers: {
					...this.getHeaderAuth(user),
					...options?.headers,
					"Content-Type": "application/json",
					Accept: "application/json",
					"x-query-reason": options?.headers["x-query-reason"] ?? "QUERY",
				},
			});

			this.handleResponseError(response);
			return response.json();
		} catch (error) {
			throw this.createErrorFromException(error);
		}
	}

	private handleResponseError(response: Response): void {
		if (!response.ok) {
			throw new AppError("REQUEST_ERROR", response.statusText, {
				data: response,
				status: response.status,
				type: response.statusText.includes("CORS") ? "CORS" : "DEFAULT",
			});
		}
	}

	private createErrorFromException(error: unknown): AppError {
		if (AppError.isError(error)) {
			return error;
		}

		if (error instanceof Error) {
			return new AppError("REQUEST_ERROR", error.message, {
				data: error,
				type: error.message.includes("CORS") ? "CORS" : "DEFAULT",
			});
		}

		return new AppError("REQUEST_ERROR", "Unknown error occurred", { data: error });
	}
}

import { ErrorType, ErrorCode } from "@Types/error";
import Logger from "node-logger-web";

export interface ExtendedErrorOptions {
	data: unknown;
	logger: Console | Logger;
	stack: string;
	type: ErrorType;
	status?: number;
	cb: () => void;
}

export interface ExtendedError {
	code: ErrorCode;
	message: string;
	options?: Partial<ExtendedErrorOptions>;
}

export interface PreviousErrorData {
	message: string;
	code: string;
}

export default class AppError extends Error implements ExtendedError {
	static readonly errorCodeRegExp = /\[\w+_?\w*\]\s/g;

	constructor(
		public code: ErrorCode = 'APP_ERROR',
		public message: string = "Something went wrong",
		public options?: Partial<ExtendedErrorOptions>,
	) {
		if (options?.data && AppError.isError(options?.data)) {
			const prevError = options.data;

			if (prevError.code) code = options.data.code;
			if (prevError.options) {
				const { type, status } = prevError.options;

				if (type) options.type = type === 'CORS' ? type : options.type;
				if (status) options.status = status;
			}

			options.data = { from_error: prevError };
		}

		if (!options?.logger) {
			options = {
				...options,
				logger: console,
			};
		}

		super(message);

		const errorObj = options?.data ? { details: options.data } : "";
		const logMessage = `[${code}] ${AppError.getMessage(message)}`;

		if (options?.logger instanceof Logger) options.logger.e(logMessage, errorObj);
		else if (options?.logger) options.logger.error(logMessage, errorObj);

		options?.cb?.();
	}

	static isError(error: unknown): error is AppError {
		return error instanceof AppError;
	}

	static getMessage(message: string): string {
		return String(message).replace(AppError.errorCodeRegExp, "").trim();
	}
}

import Logger from "node-logger-web";

export enum ErrorCode {
	// Internal
	APP_ERROR = "APP_ERROR",
	CONTEXT_MISSING = "CONTEXT_MISSING",

	// API
	API_ERROR = "API_ERROR",

	// Requests
	NOT_FOUND = "NOT_FOUND",
	REQUEST_ERROR = "REQUEST_ERROR",
	NOT_AUTHORIZED = "NOT_AUTHORIZED",

	// Values
	MISSING_VALUE = "MISSING_VALUE",
	INVALID_VALUE = "INVALID_VALUE",
}

export interface ExtendedErrorOptions {
	data: unknown;
	logger: Console | Logger;
	stack: string;
	cb: () => void;
}

export interface ExtendedError {
	code: ErrorCode;
	message: string;
	options?: Partial<ExtendedErrorOptions>;
}


export default class AppError extends Error implements ExtendedError {
	constructor(
		public code: ErrorCode = ErrorCode.APP_ERROR,
		public message: string = "Something went wrong",
		public options?: Partial<ExtendedErrorOptions>,
	) {
		super(message);

		const errorObj = options?.data ? options.data : "";
		const breakline = options?.data ? '\n' : '';

		if (options?.logger instanceof Logger) options.logger.e(`[${code}]`, message, breakline, errorObj);
		else if (options?.logger) options.logger.error(`[${code}]`, message, breakline, errorObj);

		options?.cb?.();
	}
}

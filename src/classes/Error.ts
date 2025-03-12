import Const from "@App/constants/const";
import Logger from "node-logger-web";

export const ErrorType = {
	CORS: "CORS",
	DEFAULT: "DEFAULT",
} as const;

export const ErrorCode = {
	// Internal
	APP_ERROR: "APP_ERROR",
	CONTEXT_MISSING: "CONTEXT_MISSING",

	// API
	API_ERROR: "API_ERROR",

	// Requests
	NOT_FOUND: "NOT_FOUND",
	REQUEST_ERROR: "REQUEST_ERROR",
	NOT_AUTHORIZED: "NOT_AUTHORIZED",

	// Values
	MISSING_VALUE: "MISSING_VALUE",
	INVALID_VALUE: "INVALID_VALUE",
	ENV_NOT_FOUND: "ENV_NOT_FOUND",
} as const;

type ErrorCodeKeys = keyof typeof ErrorCode;
type ErrorTypeKeys = keyof typeof ErrorType;

export interface ExtendedErrorOptions {
	data: unknown;
	logger: Console | Logger;
	stack: string;
	type: ErrorTypeKeys;
	status?: number;
	cb: () => void;
}

export interface ExtendedError {
	code: ErrorCodeKeys;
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
		public code: ErrorCodeKeys = ErrorCode.APP_ERROR,
		public message: string = "Something went wrong",
		public options?: Partial<ExtendedErrorOptions>
	) {
		if (options?.data && AppError.isError(options?.data)) {
            const prevError = options.data;

            if (prevError.code) code = options.data.code;
            if (prevError.options) {
                const { type, status } = prevError.options;

                if (type) options.type = type;
                if (status) options.status = status;
            }

            options.data = { from_error: prevError };
        }

        if (!options?.logger) {
            options = {
                ...options,
                logger: console
            }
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

	static isErrorCode(code: string): code is ErrorCodeKeys {
		return Object.keys(ErrorCode).includes(code.replace(/\W+/g, "").trim());
	}

	static getMessage(message: string): string {
		return String(message).replace(AppError.errorCodeRegExp, "").trim();
	}

	static getErrorCode(message: string): ErrorCodeKeys {
		const errorCode = message.match(AppError.errorCodeRegExp);

		if (!errorCode || errorCode.length < 1) {
			Const.logger.d("Error message is not valid object, returning default code");
			return ErrorCode.APP_ERROR;
		}

		if (!AppError.isErrorCode(errorCode[0])) {
			Const.logger.d("Error code in message is not a valid code, returning default code");
			return ErrorCode.APP_ERROR;
		}

		const code = ErrorCode[errorCode[0]];

		return code;
	}

	static getError(message: string): PreviousErrorData {
		return {
			message: AppError.getMessage(message),
			code: AppError.getErrorCode(message),
		};
	}
}

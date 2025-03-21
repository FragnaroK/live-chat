import DefaultConfig from '@Server/config';
import Values from '@Server/constants/values';
import { ErrorCodeKeys, ErrorTypeKeys } from '@Server/interfaces/error';
import { StatusKeys } from '@Server/interfaces/response';
import { Object } from '@Interface/common';
import { Log, isLog } from '@Util/logger';

export interface ExtendedErrorOptions {
    data: unknown;
    logger: Console | Log;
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
        public code: ErrorCodeKeys = Values.Error.Code.APP_ERROR,
        public status: StatusKeys = 'INTERNAL_ERROR',
        public message: string = 'Something went wrong',
        public options?: Partial<ExtendedErrorOptions>,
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
                logger: DefaultConfig.Logger.CHAT_SERVER,
            };
        }

        super(message);

        const errorObj = options?.data ? { details: options.data } : '';

        if (options?.logger) {
            (options.logger as Object<any>)[isLog(options.logger) ? 'e' : 'error'](
                `[${code}] ${AppError.getMessage(message)}`,
                errorObj,
            );
        }

        options?.cb?.();
    }

    static isError(error: unknown): error is AppError {
        return error instanceof AppError;
    }

    static getMessage(message: string): string {
        return String(message).replace(AppError.errorCodeRegExp, '').trim();
    }
}

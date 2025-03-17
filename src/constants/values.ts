import { StatusKeys } from "@Interface/response";

export default class Values {
    static readonly HttpStatus: Record<string, number> = {
        OK: 200,
        CREATED: 201,
        ACCEPTED: 202,
        BAD_REQUEST: 400,
        UNAUTHORIZED: 401,
        FORBIDDEN: 403,
        NOT_FOUND: 404,
        NOT_ALLOWED: 405,
        NOT_ACCEPTABLE: 406,
        TIMEOUT: 408,
        TOO_LARGE: 413,
        EXPIRED_TOKEN: 498,
        INTERNAL_ERROR: 500,
        NOT_IMPLEMENTED: 501,
        BAD_GATEWAY: 502,
    } as const;

    static readonly Error = {
        Type: {
            CORS: 'CORS',
            DEFAULT: 'DEFAULT',
        },

        Code: {
            APP_ERROR: 'APP_ERROR',
            CONTEXT_MISSING: 'CONTEXT_MISSING',
            API_ERROR: 'API_ERROR',
            NOT_FOUND: 'NOT_FOUND',
            REQUEST_ERROR: 'REQUEST_ERROR',
            NOT_AUTHORIZED: 'NOT_AUTHORIZED',
            MISSING_VALUE: 'MISSING_VALUE',
            INVALID_VALUE: 'INVALID_VALUE',
            ENV_NOT_FOUND: 'ENV_NOT_FOUND',
        },
    } as const;
}

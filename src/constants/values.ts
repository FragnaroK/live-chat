export default class Values {
	static readonly Username = {
		MAX_LENGTH: 30,
		MIN_LENGTH: 3,
		PATTERN: "^(?!.* )[A-Za-z][A-Za-z0-9]*$",
		HINTS: "Must be 3 to 30 characters, containing only letters or numbers",
	} as const;
	static readonly Password = {
		MIN_LENGTH: 5,
		HINTS: "Must be of at least 5 characters.",
	} as const;

	static readonly HttpStatus = {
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
			CORS: "CORS",
			DEFAULT: "DEFAULT",
		},

		Code: {
			APP_ERROR: "APP_ERROR",
			CONTEXT_MISSING: "CONTEXT_MISSING",
			API_ERROR: "API_ERROR",
			NOT_FOUND: "NOT_FOUND",
			REQUEST_ERROR: "REQUEST_ERROR",
			NOT_AUTHORIZED: "NOT_AUTHORIZED",
			MISSING_VALUE: "MISSING_VALUE",
			INVALID_VALUE: "INVALID_VALUE",
			ENV_NOT_FOUND: "ENV_NOT_FOUND",
		},
	} as const;
}


type ExtendedError = Error & { data?: string };

export class ApplicationError extends Error implements ExtendedError {
    constructor(
        public message = 'Internal server error',
        public status = 500,
        public code = 'INTERNAL_SERVER_ERROR',
    ) {
        super();
    }
}

export class NotFoundError extends ApplicationError {
    constructor(
        public message = 'We are unable to locate requested resource',
        public status = 404,
        public code = 'NOT_FOUND',
    ) {
        super();
    }
}

export class AuthenticationMissingError extends ApplicationError {
    constructor(
        public message = 'Authentication Missing',
        public status = 401,
        public code = 'AUTHENTICATION_MISSING',
    ) {
        super();
    }
}

export class WrongAuthenticationError extends ApplicationError {
    constructor(
        public message = 'Wrong Authentication',
        public status = 401,
        public code = 'WRONG_AUTHENTICATION',
    ) {
        super();
    }
}

export class InvalidValue extends ApplicationError {
    constructor(
        public message = 'Invalid value',
        public status = 400,
        public code = 'INVALID_VALUE',
        public data = 'The value specified contains invalid or forbidden characters. Please use only alphanumeric characters and underscores.',
    ) {
        super();
    }
}
export class MissingValues extends ApplicationError {
    constructor(
        public message = 'Required values are missing',
        public status = 400,
        public code = 'MISSING_VALUE',
        public data = 'Required values are missing',
    ) {
        super();
    }
}

export class InvalidUserName extends ApplicationError {
    constructor(
        public message = 'Invalid username value',
        public status = 400,
        public code = 'INVALID_USERNAME',
        public data = 'The username contains invalid or forbidden characters. Please use only alphanumeric characters and underscores.',
    ) {
        super();
    }
}

export class InvalidMessage extends ApplicationError {
    constructor(
        public message = 'Invalid message value',
        public status = 400,
        public code = 'INVALID_MESSAGE',
        public data = 'The message contains invalid or forbidden characters.',
    ) {
        super();
    }
}

import createLogger from '@Util/logger';
import pinoHttp from 'pino-http';
import getEnv from '@Util/getEnv';

const debugMode = getEnv<boolean>('DEBUG', process.env.DEBUG, false);
const logMode = getEnv<boolean>('LOGGING', process.env.LOGGING, false);

// Create loggers once during module initialization
const MIDDLEWARE_LOGGER = logMode
    ? pinoHttp({
          logger: createLogger('middleware', 'API', debugMode),
      })
    : undefined;

const CHAT_SERVER_LOGGER = logMode ? createLogger('internal', 'CHAT_SERVER', debugMode) : undefined;
const CHAT_STREAM_LOGGER = logMode ? createLogger('internal', 'CHAT_STREAM', debugMode) : undefined;
const MONGO_DB_LOGGER = logMode ? createLogger('internal', 'MONGO_DB', debugMode) : undefined;

// Export frozen object to prevent modification
const Logger = {
    MIDDLEWARE: MIDDLEWARE_LOGGER,
    CHAT_SERVER: CHAT_SERVER_LOGGER,
    CHAT_STREAM: CHAT_STREAM_LOGGER,
    MONGO_DB: MONGO_DB_LOGGER,
} as const;

export default Logger;

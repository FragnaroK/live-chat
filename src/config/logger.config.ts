import Log from '@Util/logger';
import pinoHttp from 'pino-http';
import getEnv from '@Util/getEnv';

const debugMode = getEnv<boolean>('DEBUG', process.env.DEBUG, false),
logMode = getEnv<boolean>('LOGGING', process.env.LOGGING, false);

const Logger = {
    MIDDLEWARE: logMode ? pinoHttp({ logger: Log('middleware', 'API', debugMode) }) : undefined,
    CHAT_SERVER: logMode ? Log('internal', 'CHAT_SERVER', debugMode) : undefined,
    CHAT_STREAM: logMode ? Log('internal', 'CHAT_STREAM', debugMode) : undefined,
    MONGO_DB: logMode ? Log('internal', 'MONGO_DB', debugMode) : undefined,
} as const;

export default Logger;

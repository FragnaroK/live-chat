import { LimiterConfig, ServerConfig } from '@Interface/config';
import getEnv from '@Util/getEnv';
import cors from 'cors';
import Logger from '@Util/logger';
import pinoHttp from 'pino-http';

export default class DefaultConfig {
    static readonly Log = {
        INTERNAL: Logger('internal', Boolean(getEnv(process.env.DEBUG)), 'CHAT_SERVER'),
        MIDDLEWARE: pinoHttp({ logger: Logger('middleware', Boolean(getEnv(process.env.DEBUG)), 'API') }),
    } as const;

    static readonly Limiter: LimiterConfig = {
        waitTime: 1000,
        maxMessages: 200,
        maxUsernameLength: 40,
        maxUserMessages: 5,
        maxMessageLength: 200,
    } as const;

    static readonly Cors: cors.CorsOptions = {
        methods: ['GET', 'POST'],
    } as const;

    static readonly Server: Partial<ServerConfig> = {
        port: getEnv<number>(process.env.PORT, 5000),
        mongoURI: getEnv(process.env.MONGO_URI),
        options: {
            limiter: DefaultConfig.Limiter,
        },
        cors: DefaultConfig.Cors,
    } as const;
}
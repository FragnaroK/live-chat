import { IServerConfig } from '@Server/interfaces/config';
import getEnv from '@Util/getEnv';
import Limiter from './limiter.config';
import Cors from './cors.config';

const Server: Readonly<Partial<IServerConfig>> = {
    port: getEnv<number>('PORT', process.env.PORT, 5000),
    mongoURI: getEnv<string>('MONGO_URI', process.env.MONGO_URI),
    options: { limiter: Limiter },
    cors: Cors,
} as const;

// console.debug("Default Server Values", Server)

export default Server;

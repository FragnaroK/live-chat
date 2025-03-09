import { IServerConfig } from '@Server/interfaces/config';
import getEnv from '@Util/getEnv';
import Limiter from './limiter.config';
import Cors from './cors.config';

const Server: Readonly<Partial<IServerConfig>> = {
    port: getEnv<number>(process.env.PORT, 5000),
    mongoURI: getEnv(process.env.MONGO_URI),
    options: { limiter: Limiter },
    cors: Cors,
} as const;

export default Server;

import Cors from './cors.config';
import Limiter from './limiter.config';
import Logger from './logger.config';
import Server from './server.config';

const DefaultConfig = {
    Logger,
    Server,
    Limiter,
    Cors,
} as const;

export default DefaultConfig;

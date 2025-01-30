import { Log } from '@Util/logger';
import { MiddlewareFunction } from '@/interfaces/middleware';

export default function responseHelpers(logger?: Log): MiddlewareFunction {
    return (req, resp, next) => {
        resp.error = (error) => {
            logger?.e(error, error.message);
            return resp.status(error.status).json(error);
        };

        resp.ok = (data?: {}, message?: string, status: number = 200) => {
            if (message) logger?.i(data, message);
            return resp.status(status).json(data ?? {});
        };

        logger?.debug('(Middleware) responseHelpers: Response objecte extended', resp.ok, resp.error);

        next();
    };
}

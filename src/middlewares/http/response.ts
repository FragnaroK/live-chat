import { Log } from '@Util/logger';
import { MiddlewareFunction } from '@Interface/middleware';
import Values from '@Server/constants/values';
import { StatusKeys } from '@Server/types/response';

export default function responseHelpers(logger?: Log): MiddlewareFunction {
    return (req, resp, next) => {
        resp.error = (error) => {
            logger?.e(error, error.message);
            return resp.status(Values.HttpStatus[error.status]).json(error);
        };

        resp.ok = (status: StatusKeys = "OK", data?: {}, message?: string) => {
            if (message) logger?.i(data, message);
            return resp.status(Values.HttpStatus[status]).json(data ?? {});
        };

        logger?.debug('(Middleware) responseHelpers: Response objecte extended', resp.ok, resp.error);

        next();
    };
}

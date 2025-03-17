import { Log } from '@Util/logger';
import { MiddlewareFunction } from '@Interface/middleware';
import { Values } from '@Server/constants';
import { StatusKeys } from '@Interface/response';

export default function responseHelpers(logger?: Log): MiddlewareFunction {
    return (req, resp, next) => {
        resp.error = (error) => {
            logger?.e(error, error.message);
            return resp.status(Values.HttpStatus[error.status]).json({
                code: error.code,
                message: error.message,
            });
        };

        resp.ok = <Data = {}>(status: StatusKeys = 'OK', data?: Data, message?: string) => {
            if (message) logger?.i(data, message);
            return resp.status(Values.HttpStatus[status]).json(data ?? {});
        };

        logger?.debug('(Middleware) responseHelpers: Response object extended', resp.ok, resp.error);

        next();
    };
}

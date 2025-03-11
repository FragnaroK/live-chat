import ChatUser from '@Model/user';
import { Log } from '@Util/logger';
import { IServerRequest } from '@Interface/request';
import { MiddlewareFunction } from '@Interface/middleware';
import AppError from '@Server/classes/error';
import JWT from '@Server/classes/jwt';
import Routes from '@Server/constants/routes';

export default function auth(logger?: Log): MiddlewareFunction<IServerRequest> {
    return (req, res, next) => {
        try {
            if (process.env.AUTH_BYPASS === 'true') {
                next();
                return;
            }

            const methods = [req.method, req.headers['access-control-request-method']];
            const userId = req.headers['x-user-id'];
            const url = req.url;
            const token = JWT.verifyToken(req.headers.authorization);

            logger?.warn(`New connection attempt (userId: ${userId ?? 'Missing'})`);

            if (url === Routes.ROOT.USERS.SIGNIN.path && methods.includes('POST')) {
                logger?.warn('User creation requested, Skipping auth...');
                next();
                return;
            }

            if (url !== Routes.ROOT.USERS.LOGIN.path && !token) {
                return res.error(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Missing or invalid auth token'));
            }

            if (!userId) {
                return res.error(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Missing userId'));
            }

            ChatUser.findOne({ userId })
                .then((_user) => {
                    if (!_user) {
                        return res.error(new AppError('NOT_FOUND', 'UNAUTHORIZED', `User not found (userId: ${userId})`));
                    }

                    logger?.i(`Auth successful: ${_user.username} (${_user.userId})`);
                    next();
                })
                .catch((err) => {
                    throw new Error(err.message);
                });
        } catch (err: any) {
            return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', `${err.message}`));
        }
    };
}

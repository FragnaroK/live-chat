import ChatUser from '@Model/user';
import { Log } from '@Util/logger';
import { IServerRequest } from '@/interfaces/request';
import { ApplicationError, AuthenticationMissingError, NotFoundError } from '../../classes/error';
import { MiddlewareFunction } from '@/interfaces/middleware';

export default function auth(logger?: Log): MiddlewareFunction<IServerRequest> {
    return (req, res, next) => {
        try {
            if (process.env.AUTH_BYPASS === 'true') {
                next();
                return;
            }

            const methods = [req.method, req.headers['access-control-request-method']];
            const userId = req.headers['x-user-id'];

            logger?.warn(`New connection attempt (userId: ${userId ?? 'Missing'})`);

            if (req.url === '/chat/users' && (methods.includes('POST') || methods.includes('OPTIONS'))) {
                logger?.warn('User creation requested, Skipping auth...');
                next();
                return;
            }

            if (!userId) {
                return res.error(new AuthenticationMissingError('Authorization failed: Missing userId'));
            }

            ChatUser.findOne({ userId })
                .then((_user) => {
                    if (!_user) {
                        return res.error(new NotFoundError(`Auth failed: User not found (userId: ${userId})`));
                    }

                    logger?.i(`Auth successful: ${_user.username} (${_user.userId})`);
                    next();
                })
                .catch((err) => {
                    throw new Error(err.message);
                });
        } catch (err: any) {
            return res.error(new ApplicationError(`Authorization error: ${err.message}`));
        }
    };
}

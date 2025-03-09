import { SocketMiddlewareFunction } from '@Interface/middleware';
import ChatUser, { MChatUser } from '@Model/user';
import AppError from '@Server/classes/error';
import { Log } from '@Util/logger';

export default function auth(logger?: Log): SocketMiddlewareFunction {
    return (socket, next) => {
        if (process.env.AUTH_BYPASS === 'true') {
            next();
            return;
        }

        const userId = socket.handshake.query?.userId as string;

        if (!userId) {
            logger?.warn(`Connection rejected: Missing userId`);
            return next(new AppError('MISSING_VALUE', 'UNAUTHORIZED', 'Connection rejected: Missing userId'));
        }

        ChatUser.findOne({ userId })
            .then((user: MChatUser | null) => {
                if (!user) {
                    logger?.warn(`Connection rejected: User not found (userId: ${userId})`);
                    return next(new AppError('NOT_FOUND', 'UNAUTHORIZED', 'Connection rejected: User not found (userId: ${userId})'));
                }

                // Attach user information to the socket
                socket.data.user = user;
                logger?.i(`Authenticated user: ${user.username} (${user.userId})`);
                next();
            })
            .catch((err) => {
                logger?.e(`Error during authentication: ${err.message}`);
                next(new AppError('APP_ERROR', 'INTERNAL_ERROR', `Error during authentication: ${err.message}`));
            });
    };
}

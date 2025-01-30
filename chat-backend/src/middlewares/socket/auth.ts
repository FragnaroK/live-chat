import { SocketMiddlewareFunction } from '@Interface/middleware';
import ChatUser, { IChatUser } from '@Model/user';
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
            return next(new Error('authFailed'));
        }

        ChatUser.findOne({ userId })
            .then((user: IChatUser | null) => {
                if (!user) {
                    logger?.warn(`Connection rejected: User not found (userId: ${userId})`);
                    return next(new Error('authFailed'));
                }

                // Attach user information to the socket
                socket.data.user = user;
                logger?.i(`Authenticated user: ${user.username} (${user.userId})`);
                next();
            })
            .catch((err) => {
                logger?.e(`Error during authentication: ${err.message}`);
                next(new Error('authFailed'));
            });
    };
}

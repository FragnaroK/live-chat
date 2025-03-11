import { SocketMiddlewareFunction } from '@Interface/middleware';
import ChatUser, { MChatUser } from '@Model/user';
import AppError from '@Server/classes/error';
import JWT from '@Server/classes/jwt';
import getEnv from '@Server/utils/getEnv';
import { Log } from '@Util/logger';

export default function auth(logger?: Log): SocketMiddlewareFunction {
    return (socket, next) => {
        if (getEnv<boolean>(process.env.AUTH_BYPASS, false)) {
            next();
            return;
        }

        const userId = socket.handshake.query?.userId as string;
        const token = JWT.verifyToken(socket.handshake.query?.token as string);

        if (!token) {
            return next(new AppError('MISSING_VALUE', 'UNAUTHORIZED', 'Missing or invalid token'))
        }

        if (!userId) {
            return next(new AppError('MISSING_VALUE', 'UNAUTHORIZED', 'Missing or invalid userId'));
        }

        ChatUser.findOne({ userId })
            .then((user: MChatUser | null) => {
                if (!user) {
                    return next(new AppError('NOT_FOUND', 'UNAUTHORIZED', `Connection rejected: User not found (userId: ${userId})`));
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

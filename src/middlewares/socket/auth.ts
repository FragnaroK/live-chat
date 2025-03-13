import { SocketMiddlewareFunction } from '@Interface/middleware';
import ChatUser, { MChatUser } from '@Model/user';
import AppError from '@Server/classes/error';
import JWT from '@Server/classes/jwt';
import getEnv from '@Server/utils/getEnv';
import { Log } from '@Util/logger';
import ChatUtil from '@Server/classes/chatUtil';

export default function auth(logger?: Log): SocketMiddlewareFunction {
    return async (socket, next) => {
        try {
            if (getEnv<boolean>('AUTH_BYPASS', process.env.AUTH_BYPASS, false)) {
                next();
                return;
            }

            // Extract userId and token from the handshake query
            const userId = socket.handshake.query?.userId;
            const tokenString = socket.handshake.query?.token;
            
            if (!userId) {
                return next(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Missing userId', { logger }));
            }

            logger?.w(`New socket connection attempt (userId: ${userId})`);

            if (!tokenString || typeof tokenString !== 'string') {
                return next(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Missing or invalid token', { logger }))
            }
            
            const token = JWT.verify(tokenString);

            // Check token expiration and validity
            if (!token) {
                return next(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Missing token', { logger }));
            }

            if (token === 'ERROR') {
                return next(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Invalid token', { logger }));
            }

            if (token === 'EXPIRED') {
                return next(new AppError('NOT_AUTHORIZED', 'EXPIRED_TOKEN', 'Token has expired', { logger }));
            }

            // Lookup the user by userId
            const user = await ChatUser.findOne({ userId });

            if (!user) {
                return next(new AppError('NOT_FOUND', 'UNAUTHORIZED', `User not found (userId: ${userId})`, { logger }));
            }

            // Validate that the token belongs to the user
            if (!ChatUtil.user.isTokenOwner(user, token)) {
                return next(
                    new AppError(
                        'NOT_AUTHORIZED',
                        'UNAUTHORIZED',
                        'This is not your token, this connection has been reported.',
                        { logger }
                    ),
                );
            }

            logger?.i(`Socket auth successful: ${user.username} (${user.userId})`);
            // Attach the user to the socket data so that subsequent event handlers can use it.
            socket.data.user = user;
            next();
        } catch (err: any) {
            logger?.e(`Error during socket authentication: ${err.message}`);
            next(new AppError('APP_ERROR', 'INTERNAL_ERROR', `Error during authentication`, { data: err, logger }));
        }
    };
}

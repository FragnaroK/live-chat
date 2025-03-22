/* eslint-disable prettier/prettier */
import ChatUser from '@Model/user';
import { Log } from '@Util/logger';
import { IServerRequest, QueryReasonHeader } from '@Interface/request';
import { MiddlewareFunction } from '@Interface/middleware';
import AppError from '@Server/classes/error';
import JWT from '@Server/classes/jwt';
import { API } from '@Server/constants';
import ChatUtil from '@Server/classes/chatUtil';
import DefaultConfig from '@Server/config';

const allowedPostPaths = [API.ROOT.USERS.SIGNUP.path, API.ROOT.USERS.LOGIN.path];
const allowedGetPaths = [API.ROOT.USERS.USER_EXIST.path, API.HEALTH.path, API.ROOT.DOCS.path];

export default function auth(): MiddlewareFunction<IServerRequest> {
    const logger = DefaultConfig.Logger.CHAT_SERVER
    
    return async (req, res, next) => {
        try {
            if (process.env.AUTH_BYPASS === 'true') {
                next();
                return;
            }

            const methods = [req.method, req.headers['access-control-request-method']];
            const reason = req.headers['x-query-reason'] as QueryReasonHeader;
            const url = req.path.replace(API.VERSION, '');

            // if (API.HEALTH.path === url) {
            //     logger?.info('Health check requested, Skipping auth...');
            //     next();
            //     return;
            // }

            // if (allowedPostPaths.includes(url) && methods.includes('POST') && reason === 'NEW') {
            //     logger?.warn('User creation or login requested, Skipping auth...');
            //     next();
            //     return;
            // }

            // if (allowedGetPaths.includes(url) && methods.includes('GET')) {
            //     logger?.warn(`Accessed to whitelisted path without auth ${url}`);
            //     next();
            //     return;
            // }

            const userId = req.headers['x-user-id'];
            const token = JWT.verify(req.headers.authorization);

            if (!token) {
                return res.error(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Missing token'));
            }

            if (token === 'ERROR') {
                return res.error(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Invalid token'));
            }

            if (token === 'EXPIRED') {
                return res.error(new AppError('NOT_AUTHORIZED', 'EXPIRED_TOKEN', 'Token has expired'));
            }

            if (!userId) {
                return res.error(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Missing userId'));
            }

            logger?.warn(`New connection attempt (userId: ${userId ?? 'Missing'})`);

            const user = await ChatUser.findOne({ userId });

            if (!user) {
                return res.error(new AppError('NOT_FOUND', 'UNAUTHORIZED', `User not found (userId: ${userId})`));
            }

            // Validate that the token belongs to the user
            if (!ChatUtil.user.isTokenOwner(user, token)) {
                return res.error(
                    new AppError(
                        'NOT_AUTHORIZED',
                        'UNAUTHORIZED',
                        'This is not your token, this request has been reported.',
                    ),
                );
            }

            logger?.i(`Auth successful: ${user.username} (${user.userId})`);
            next();
        } catch (err: any) {
            return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', `${err.message}`));
        }
    };
}

import getEnv from '@Server/utils/getEnv';
import AppError from './error';
import { ChatUserSchema, CleanChatUserSchema } from '@Server/interfaces/schemas';
import jwt, { JwtPayload } from 'jsonwebtoken';
import _ from 'lodash';

type JwtErrorCode = 'TokenExpiredError' | 'JsonWebTokenError' | 'NotBeforeError';
type JwtVerifyStatus = 'VALID' | 'EXPIRED' | 'ERROR';

export default class JWT {
    private static readonly secret: string = getEnv('JWT_KEY', process.env.JWT_KEY);

    private static checkSecret() {
        if (!this.secret.trim()) {
            throw new AppError('ENV_NOT_FOUND', 'INTERNAL_ERROR', 'JWT secret unavailable');
        }
    }

    private static readonly isJwtError = (error: any): error is jwt.VerifyErrors => Object.keys(error).includes('name');
    private static readonly isExpiredError = (name: string): name is JwtErrorCode => name === 'TokenExpiredError';

    static readonly create = (user: ChatUserSchema) => {
        try {
            this.checkSecret();

            const token = jwt.sign(
                {
                    userId: user.userId,
                    username: user.username,
                    color: user.color,
                },
                this.secret,
                { expiresIn: '10h' },
            );

            return {
                ...user,
                token,
            };
        } catch (error) {
            throw new AppError('APP_ERROR', 'INTERNAL_ERROR', 'JWT failed when generating new token');
        }
    };

    static readonly verify = (authHeader?: string): JwtVerifyStatus | jwt.JwtPayload | string | null => {
        if (!authHeader) return null;

        const token = authHeader?.split(' ')[1];

        if (!token || !token.trim()) return null;

        try {
            const verifiedToken = jwt.verify(token, this.secret);

            return verifiedToken;
        } catch (err) {
            if (!err) throw new AppError('APP_ERROR', 'INTERNAL_ERROR', 'JWT verification failed but error undefined');

            if (JWT.isJwtError(err)) {
                switch (err.name) {
                    case 'TokenExpiredError':
                        return 'EXPIRED';
                    case 'JsonWebTokenError':
                        return 'ERROR';
                    case 'NotBeforeError':
                        return 'ERROR';
                    default:
                        throw new AppError('APP_ERROR', 'INTERNAL_ERROR', 'JWT payload not what expected', { data: err });
                }
            }

            throw new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not verify token', { data: err });
        }
    };
}

import getEnv from '@Server/utils/getEnv';
import AppError from './error';
import { ChatUserSchema } from '@Server/interfaces/schemas';
import jwt, { JwtPayload } from 'jsonwebtoken';
import _ from 'lodash';

export default class JWT {
    private static readonly secret: string = getEnv('JWT_KEY', process.env.JWT_KEY);

    private static checkSecret() {
        if (!this.secret.trim()) {
            throw new AppError('ENV_NOT_FOUND', 'INTERNAL_ERROR', 'JWT secret unavailable');
        }
    }

    static readonly getToken = (user: ChatUserSchema) => {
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

    static readonly verifyToken = (authHeader?: string): string | JwtPayload | null => {
        if (!authHeader) return null;

        const token = authHeader?.split(' ')[1];

        if (!token.trim()) return null;

        const decodedToken = jwt.verify(token, this.secret);

        return decodedToken;
    };
}

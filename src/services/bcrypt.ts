import bcrypt from 'bcrypt';
import WorkerServiceBase from '@Class/abstract/serviceWorker';
import { BcryptPayload, BcryptOperation } from '@Interface/workers';
import AppError from '@Class/error';
import createLogger from '@Server/utils/logger';

class BcryptService extends WorkerServiceBase {
    protected static logger = createLogger('internal', 'SERVICE::bcrypt', this.isDebug);
    private static worker = this.createRunner<BcryptPayload, BcryptOperation>('bcrypt');
    private static saltRounds = this.isProd ? 12 : 10;

    static async hashPassword(password: string, rounds = this.saltRounds): Promise<string> {
        if (this.isTest) {
            this.logger.d({ password, rounds }, '(test) Hashing password without worker');
            return bcrypt.hash(password, 8);
        }

        try {
            const result = await this.worker.run<string>({
                operation: 'hash',
                payload: {
                    password,
                    rounds,
                },
            });

            this.logger.d({ password, rounds, result }, 'Hashed password');
            return result;
        } catch (error) {
            if (AppError.isError(error)) throw error;
            throw new AppError('APP_ERROR', 'INTERNAL_ERROR', `Error hashing password`, { data: error });
        }
    }

    static async comparePasswords(password: string, hashedPassword: string): Promise<boolean> {
        if (this.isTest) {
            this.logger.d({ password, hashedPassword }, '(test) Comparing passwords without worker');
            return bcrypt.compare(password, hashedPassword);
        }

        try {
            const result = await this.worker.run<boolean>({
                operation: 'compare',
                payload: {
                    password,
                    hash: hashedPassword,
                },
            });

            this.logger.d({ password, hashedPassword, result }, 'Compared passwords');
            return result;
        } catch (error) {
            if (AppError.isError(error)) throw error;
            throw new AppError('APP_ERROR', 'INTERNAL_ERROR', `Error comparing passwords`, { data: error });
        }
    }
}

export default BcryptService;

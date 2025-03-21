import bcrypt from 'bcrypt';
import WorkerServiceBase from '@Server/classes/abstract/serviceWorker';
import { BcryptPayload, BcryptOperation } from '@Interface/workers';
import AppError from '@Server/classes/error';

class BcryptService extends WorkerServiceBase {
    private static saltRounds = this.isProd ? 12 : 10;

    private static worker = this.createRunner<BcryptPayload, BcryptOperation>('bcrypt');

    static async hashPassword(password: string, rounds = this.saltRounds): Promise<string> {
        if (this.isTest) return bcrypt.hash(password, 8);

        try {
            const result = await this.worker.run<string>({
                operation: 'hash',
                payload: {
                    password,
                    rounds,
                },
            });

            return result;
        } catch (error) {
            if (AppError.isError(error)) throw error;
            throw new AppError('APP_ERROR', 'INTERNAL_ERROR', `Error hashing password`, { data: error });
        }
    }

    static async comparePasswords(password: string, hashedPassword: string): Promise<boolean> {
        if (this.isTest) return bcrypt.compare(password, hashedPassword);

        try {
            const result = await this.worker.run<boolean>({
                operation: 'compare',
                payload: {
                    password,
                    hash: hashedPassword,
                },
            });

            return result;
        } catch (error) {
            if (AppError.isError(error)) throw error;
            throw new AppError('APP_ERROR', 'INTERNAL_ERROR', `Error comparing passwords`, { data: error });
        }
    }
}

export default BcryptService;

import { parentPort, workerData } from 'worker_threads';
import bcrypt from 'bcrypt';
import { BcryptOperation, BcryptPayload } from '@Interface/workers';
import WorkerOperationBase from '@Class/abstract/workerOperation';

class BcryptWorker extends WorkerOperationBase<BcryptPayload, BcryptOperation> {
    constructor(data: any, port: MessagePort | null) {
        super(__filename, data, port);
    }

    private hash() {
        const { password, rounds } = this.payload;
        this.logger.d({ password, rounds }, 'Hashing password');

        bcrypt
            .hash(password, rounds || 14)
            .then((result) => {
                this.logger.d({ password, rounds, result }, 'Hashed password');
                this.send<string>({ operation: 'hash', payload: result, status: 'success' });
            })
            .catch((error) => this.handleError(error));
    }

    private compare() {
        const { password, hash } = this.payload;
        this.logger.d({ password, hash }, 'Comparing passwords');

        if (!hash) {
            this.handleError(new Error('Hash is required for comparison'));
            return;
        }

        bcrypt
            .compare(password, hash)
            .then((result) => {
                this.logger.d({ password, hash, result }, 'Compared passwords');
                this.send<boolean>({ operation: 'compare', payload: result, status: 'success' });
            })
            .catch((error) => this.handleError(error));
    }

    start() {
        const operation = this.operation;

        this.logger.d({ operation }, 'Starting operation');

        if (operation === 'hash') this.hash();
        else if (operation === 'compare') this.compare();
        else this.handleError(new Error(`Invalid operation: ${operation}`));
    }
}

new BcryptWorker(workerData, parentPort as MessagePort | null).start();

import { ServiceWorkerBasePayload } from '@Server/interfaces/workers';
import AppError from '../error';

// Base class for worker operation files located in the backend/src/workers directory
export default abstract class WorkerOperationBase<Data = unknown, Operation = string> {
    constructor(
        private readonly data: ServiceWorkerBasePayload<Data, Operation>,
        private readonly port: MessagePort | null,
    ) {}

    protected get payload(): Data {
        return this.data.payload;
    }

    protected get operation(): Operation {
        return this.data.operation;
    }

    protected send<Return = Data>(payload: ServiceWorkerBasePayload<Return, Operation>) {
        if (!this.port) throw new Error('Port is not available');

        this.port.postMessage(payload);
    }

    protected handleError(error: Error) {
        this.send({
            operation: this.operation,
            payload: this.payload,
            status: 'error',
            error: new AppError('APP_ERROR', 'INTERNAL_ERROR', error.message, { data: error }),
        });
    }

    protected abstract start(): void;
}

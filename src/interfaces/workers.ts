import AppError from '@Class/error';

type ServiceWorkerBaseStatus = 'success' | 'error';

export interface ServiceWorkerBasePayload<Data = unknown, Operations = string> {
    operation: Operations;
    payload: Data;
    status?: ServiceWorkerBaseStatus;
    error?: AppError;
}

export type BcryptOperation = 'hash' | 'compare';

export interface BcryptPayload {
    password: string;
    hash?: string;
    rounds?: number;
}

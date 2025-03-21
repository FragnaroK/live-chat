import { Worker } from 'worker_threads';
import AppError from '../error';
import getEnv from '@Server/utils/getEnv';
import path from 'path';
import { ServiceWorkerBasePayload } from '@Interface/workers';
import rootPath from 'get-root-path';

export default abstract class WorkerServiceBase {
    protected static get isTest(): boolean {
        return getEnv('NODE_ENV', process.env.NODE_ENV) === 'test';
    }

    protected static get isProd(): boolean {
        return getEnv('NODE_ENV', process.env.NODE_ENV) === 'production';
    }

    protected static createRunner<D = unknown, O = string>(workerName: string) {
        return {
            run: <ReturnData = D>(payload: ServiceWorkerBasePayload<D, O>): Promise<ReturnData> => {
                return new Promise((resolve, reject) => {
                    // Path needs to be the build output folder
                    const worker = new Worker(path.join(rootPath, 'build/src/workers', `${workerName}.worker.js`), {
                        workerData: payload,
                    });

                    worker.on('message', (response: ServiceWorkerBasePayload<ReturnData, O>) => {
                        if (response.status === 'success') {
                            resolve(response.payload);
                        } else {
                            reject(response.error);
                        }
                    });

                    worker.on('error', (err) => {
                        reject(new AppError('APP_ERROR', 'INTERNAL_ERROR', `Worker error: ${err.message}`));
                    });

                    worker.on('exit', (code) => {
                        if (code !== 0) {
                            reject(new AppError('APP_ERROR', 'INTERNAL_ERROR', `Worker exited with code ${code}`));
                        }
                    });
                });
            },
        };
    }
}

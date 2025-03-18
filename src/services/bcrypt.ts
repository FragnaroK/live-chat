import { Worker } from 'worker_threads';
import path from 'path';
import { BcryptOperation, WorkerResponse } from '@Interface/workers';
import AppError from '@Server/classes/error';
import getEnv from '@Server/utils/getEnv';
import bcrypt from 'bcrypt';

class BcryptService {
  private static workerPath = path.join(__dirname, '../workers/bcrypt.js');
  private static saltRounds = process.env.NODE_ENV === 'production' ? 12 : 10;
  private static isTest = getEnv('NODE_ENV', process.env.NODE_ENV) === 'test';

  static async hashPassword(password: string, rounds = this.saltRounds): Promise<string> {
    if (this.isTest) return bcrypt.hash(password, 8);
    
    const result = await this.executeInWorker({
      operation: 'hash',
      password,
      rounds
    });

    return result as string;
  }

  static async comparePasswords(password: string, hashedPassword: string): Promise<boolean> {
    if (this.isTest) return bcrypt.compare(password, hashedPassword);    

    const result = await this.executeInWorker({
      operation: 'compare',
      password,
      hash: hashedPassword
    });

    return result as boolean;
  }

  private static executeInWorker(operation: BcryptOperation): Promise<unknown> {
    return new Promise((resolve, reject) => {
      const worker = new Worker(this.workerPath, {
        workerData: operation
      });

      worker.on('message', (data: WorkerResponse<unknown>) => {
        if (data.success) {
          resolve(data.result);
        } else {
          reject(new AppError('APP_ERROR', 'INTERNAL_ERROR', data.error || 'Unknown worker error'));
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
  }
}

export default BcryptService;
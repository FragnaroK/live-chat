import AppError from '@Class/error';
import { StatusKeys } from '../response';

export {};

declare global {
    namespace Express {
        export interface Response {
            error: (error: AppError) => void;
            ok: (status?: StatusKeys, data?: {}, message?: string) => void;
        }
    }
}

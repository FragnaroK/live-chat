import AppError from '@Class/error';
import { StatusKeys } from '@Interface/response';

export {};

declare global {
    namespace Express {
        export interface Response {
            error: (error: AppError) => void;
            ok: <Data = {}>(status?: StatusKeys, data?: Data, message?: string) => void;
        }
    }
}

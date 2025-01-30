import { ApplicationError } from '@/classes/error';

export {};

declare global {
    namespace Express {
        export interface Response {
            error: (error: ApplicationError) => void;
            ok: (data?: {}, message?: string, status?: number) => void;
        }
    }
}

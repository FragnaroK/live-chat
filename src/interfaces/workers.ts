export type BcryptOperationType = 'hash' | 'compare';

export interface BcryptOperation {
  operation: BcryptOperationType;
  password: string;
  hash?: string;
  rounds?: number;
}

export interface WorkerResponse<T> {
  success: boolean;
  result?: T;
  error?: string;
}
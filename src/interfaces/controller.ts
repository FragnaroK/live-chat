import { NextFunction, Request, Response } from 'express';

export type ControllerFunction<Data = any> = (request: Request<Data>, response: Response, next: NextFunction) => void;
export type AsyncControllerFunction<Data = any> = (request: Request<Data>, response: Response, next: NextFunction) => Promise<void>;

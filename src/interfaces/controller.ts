import { NextFunction, Request, Response } from 'express';
import { Namespace } from 'socket.io';
import { ILimiterConfig } from './config';

export interface ControllerWrapperValue extends Partial<ILimiterConfig> {
    socket?: Namespace;
}

export type ControllerFunction<Params = any, ReqBody = any, ResBody = any, ReqQuery = any> = (
    request: Request<Params, ResBody, ReqBody, ReqQuery>,
    response: Response,
    next: NextFunction,
) => void;
export type AsyncControllerFunction<Params = any, ReqBody = any, ResBody = any, ReqQuery = any> = (
    request: Request<Params, ResBody, ReqBody, ReqQuery>,
    response: Response,
    next: NextFunction,
) => Promise<void>;

export type WrappedControllerFunction<Params = any, ReqBody = any, ResBody = any, ReqQuery = any, Value = ControllerWrapperValue> = (
    value: Partial<Value>,
) => (request: Request<Params, ResBody, ReqBody, ReqQuery>, response: Response, next: NextFunction) => void;

export type WrappedAsyncControllerFunction<Params = any, ReqBody = any, ResBody = any, ReqQuery = any, Value = ControllerWrapperValue> = (
    value: Partial<Value>,
) => (request: Request<Params, ResBody, ReqBody, ReqQuery>, response: Response, next: NextFunction) => Promise<void>;

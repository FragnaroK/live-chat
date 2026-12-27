import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import asyncHandler from '@Util/asyncHandler';
import ChatController from '@Controller/message';
import type { IServerConfig } from '@Interface/config';
import { Namespace } from 'socket.io';
import ChatSocket from '@Service/socket';
import DefaultConfig from '@Server/config';

export default function messageRoutes(config: IServerConfig, socketNamespace: Namespace) {
    const router = Router();
    const socketLogger = DefaultConfig.Logger.CHAT_STREAM;
    const { maxMessages, maxMessageLength } = config.options.limiter;

    // Rate Limiter Middleware
    const limiter = rateLimit({
        windowMs: config.options?.limiter.waitTime,
        max: config.options?.limiter.maxUserMessages,
        message: `Too many messages, please try again in ${config.options?.limiter.waitTime / 1000} seconds`,
    });

    const socket = new ChatSocket(socketNamespace, socketLogger).io as Namespace;

    router
        .route('/')
        .get(asyncHandler(ChatController.getAllMessages({ maxMessages })))
        .post(limiter, asyncHandler(ChatController.postMessage({ socket, maxMessageLength })));

    return router;
}

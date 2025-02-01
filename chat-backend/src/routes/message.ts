import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import asyncHandler from '@Util/asyncHandler';
import ChatController from '@Controller/message';
import type { ServerConfig } from '@/interfaces/config';
import { Namespace } from 'socket.io';
import ChatSocket from '@/services/socket';
import Logger from '@Util/logger';

export default function messageRoutes(config: ServerConfig, socketNamespace: Namespace) {
    const router = Router();
    const socketLogger = process.env.LOGGING === 'true' ? Logger('internal', process.env.DEBUG === 'true', 'CHAT_STREAM') : undefined;
    const { maxMessages, maxMessageLength } = config.limiter;

    // Rate Limiter Middleware
    const limiter = rateLimit({
        windowMs: config.limiter.waitTime,
        max: config.limiter.maxUserMessages,
        message: `Too many messages, please try again in ${config.limiter.waitTime / 1000} seconds`,
    });

    const socket = new ChatSocket(socketNamespace, socketLogger);

    // router.use()

    router
        .route('/')
        .get(asyncHandler(ChatController.getAllMessages(maxMessages)))
        .post(limiter, asyncHandler(ChatController.postMessage(socket.io as Namespace, maxMessageLength)));

    return router;
}

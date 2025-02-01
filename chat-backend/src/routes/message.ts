import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import asyncHandler from '@Util/asyncHandler';
import ChatController from '@Controller/message';
import type { ServerConfig } from '@/interfaces/config';
import { Namespace } from 'socket.io';
import ChatSocket from '@/services/socket';
import Logger from '@Util/logger';
import getEnv from '@/utils/getEnv';

export default function messageRoutes(config: ServerConfig, socketNamespace: Namespace) {
    const router = Router();
    const socketLogger = getEnv<boolean>(process.env.LOGGING, false)
        ? Logger('internal', getEnv<boolean>(process.env.DEBUG), 'CHAT_STREAM')
        : undefined;
    const { maxMessages, maxMessageLength } = config.options.limiter;

    // Rate Limiter Middleware
    const limiter = rateLimit({
        windowMs: config.options?.limiter.waitTime,
        max: config.options?.limiter.maxUserMessages,
        message: `Too many messages, please try again in ${config.options?.limiter.waitTime / 1000} seconds`,
    });

    const socket = new ChatSocket(socketNamespace, socketLogger);

    // router.use()

    router
        .route('/')
        .get(asyncHandler(ChatController.getAllMessages(maxMessages)))
        .post(limiter, asyncHandler(ChatController.postMessage(socket.io as Namespace, maxMessageLength)));

    return router;
}

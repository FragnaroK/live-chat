import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import asyncHandler from '@Utils/asyncHandler';
import ChatController from '@Controllers/message';
import type { ServerConfig } from '@Types';
import { Server as SocketIOServer } from 'socket.io';

export default function messageRoutes(config: ServerConfig, io: SocketIOServer) {
    const router = Router();
    const { maxMessages, maxUsernameLength, maxMessageLength } = config.limiter;

    // Rate Limiter Middleware
    const limiter = rateLimit({
        windowMs: config.limiter.waitTime,
        max: config.limiter.maxUserMessages,
        message: `Too many messages, please try again in ${config.limiter.waitTime / 1000} seconds`,
    });

    router
        .route('/')
        .get(asyncHandler(ChatController.getAllMessages(maxMessages)))
        .post(limiter, asyncHandler(ChatController.postMessage(io, maxUsernameLength, maxMessageLength)));

    return router;
}

import express from 'express';
import messageRoutes from './message';
import userRoutes from './user';
import type { ServerConfig } from '@/interfaces/config';
import { Server as SocketIOServer } from 'socket.io';

export default function rootRoute(CONFIG: ServerConfig, root: string, io: SocketIOServer) {
    const router = express.Router();

    router.get('/', (req, res) => {
        res.status(200).json({ status: 'Noice!' });
    });

    router.use('/messages', messageRoutes(CONFIG, io.of(`/${root}/messages`)));
    router.use('/users', userRoutes(CONFIG));

    return router;
}

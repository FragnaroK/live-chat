import express from 'express';
import message from '@Route/message';
import user from '@Route/user';
import type { ServerConfig } from '@Interface/config';
import { Server as SocketIOServer } from 'socket.io';

export default function rootRoute(CONFIG: ServerConfig, root: string, io: SocketIOServer) {
    const router = express.Router();

    router.get('/', (req, res) => {
        res.status(200).json({ status: 'Noice!' });
    });

    router.use('/messages', message(CONFIG, io.of(`/${root}/messages`)));
    router.use('/users', user(CONFIG));

    return router;
}

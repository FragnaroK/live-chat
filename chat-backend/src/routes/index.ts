import express from 'express';
import chatRoutes from './chat';
import userRoutes from './user';
import type { ServerConfig } from '@Types';

export default function rootRoute(CONFIG: ServerConfig) {
    const router = express.Router();

    router.get('/', (req, res) => {
        res.status(200).json({ status: 'Noice!' });
    });

    router.use('/messages', chatRoutes(CONFIG));
    router.use('/users', userRoutes(CONFIG));

    return router;
}

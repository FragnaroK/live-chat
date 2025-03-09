import express from 'express';
import message from '@Route/message';
import user from '@Route/user';
import type { IServerConfig } from '@Interface/config';
import { Server as SocketIOServer } from 'socket.io';
import Routes from '@Server/constants/routes';

export default function rootRoute(config: IServerConfig, io: SocketIOServer) {
    const router = express.Router();

    router.get('/', (req, res) => {
        res.ok('OK', { status: 'Noice!' })
    });

    router.use(Routes.ROOT.MESSAGES.basename, message(config, io.of(Routes.ROOT.MESSAGES.path)));
    router.use(Routes.ROOT.USERS.basename, user(config));

    return router;
}

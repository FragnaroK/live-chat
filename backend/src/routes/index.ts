import express from 'express';
import message from '@Route/message';
import user from '@Route/user';
import type { IServerConfig } from '@Interface/config';
import { Server as SocketIOServer } from 'socket.io';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from '../apidoc.json';
import { API } from '@Server/constants';
import auth from '@Server/middlewares/http/auth';

const router = express.Router();

export default function rootRoute(config: IServerConfig, io: SocketIOServer) {
    router.get('/', (req, res) => {
        res.ok('OK', { status: 'Noice!' });
    });

    router.use(API.ROOT.USERS.path, user(config));
    router.use(API.ROOT.MESSAGES.path, auth(), message(config, io.of(`${API.VERSION}${API.ROOT.MESSAGES.path}`)));
    router.use(API.ROOT.DOCS.path, swaggerUi.serve, swaggerUi.setup(swaggerDocument));

    return router;
}

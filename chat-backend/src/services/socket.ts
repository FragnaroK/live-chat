import auth from '@/middlewares/socket/auth';
import { Log } from '@Util/logger';
import { IChatUser } from '@Model/user';
import { Server as SocketIOServer, Socket, Namespace } from 'socket.io';

type ChatSocketIO = SocketIOServer | Namespace;

interface IChatSocket {
    io: Readonly<ChatSocketIO>;
}

export default class ChatSocket implements IChatSocket {
    private readonly logger?: Log;
    public readonly io;

    constructor(io: ChatSocketIO, logger?: Log) {
        this.io = io;
        this.logger = logger;
        this.init();
    }

    private init() {
        this.io.use(auth(this.logger));

        this.io.on('connection', (socket: Socket) => {
            const user = socket.data.user as IChatUser; // Access the user attached in the middleware

            this.logger?.info(`User ${user.username} connected to ${socket.nsp.name} stream.`);

            socket.on('disconnect', (reason) => {
                this.logger?.info(`Client disconnected: ${socket.id} (${reason})`);
            });
        });
    }
}

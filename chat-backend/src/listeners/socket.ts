import ChatUser, { IChatUser } from '@/models/user';
import { Server as SocketIOServer, Socket } from 'socket.io';

class ChatSocketUser {
    private readonly socket: Socket;
    private userId?: string;
    public user?: IChatUser;

    constructor(socket: Socket) {
        this.socket = socket;
    }

    async init() {
        if (!this.socket.handshake.query?.userId) {
            this.socket.emit('authFailed');
            this.socket.disconnect();
            return null;
        }

        this.userId = this.socket.handshake.query.userId as string;

        await this.logIn();
    }

    async logIn() {
        const user = await ChatUser.findOne({ userId: this.userId });

        if (!user) {
            this.socket.emit('authFailed');
            this.socket.disconnect();
            return;
        }

        console.log(`User connected: ${user.username} - (${user.userId})`);
        this.user = user;
    }
}

export default class ChatSocket {
    private readonly io: SocketIOServer;

    constructor(io: SocketIOServer) {
        this.io = io;
    }

    init() {
        this.io.on('connection', async (socket: Socket) => {
            console.log(`New connection attempt: ${socket.id}`);

            const user = new ChatSocketUser(socket);

            socket.on('disconnect', (reason) => {
                console.log(`Client disconnected: ${socket.id} (${reason})`);
            });
        });
    }
}

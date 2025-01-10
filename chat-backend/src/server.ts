import express from 'express';
import mongoose from 'mongoose';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './apidoc.json';
import type { LimiterConfig, ServerConfig } from '@Types';
import router from './routes';
import { Server as HttpServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';

export class ChatServer {
    public CONFIG: ServerConfig;
    public isActive: boolean = false;
    public readonly app: express.Application = express();

    private serverInstance: HttpServer | null = null;
    private io: SocketIOServer | null = null;

    private readonly DEFAULT_LIMITER: LimiterConfig = {
        waitTime: 1000,
        maxMessages: 200,
        maxUsernameLength: 40,
        maxUserMessages: 5,
        maxMessageLength: 200,
    };

    constructor(config: ServerConfig) {
        const limiter = { ...this.DEFAULT_LIMITER, ...config.limiter };
        this.CONFIG = { ...config, limiter };
    }

    async start(): Promise<this> {
        if (this.isActive) return this;

        this.configureOptions();
        this.initializeHttpServer();
        await this.connectToMongoDB();
        this.setupMiddlewares();
        this.setupRoutes();
        this.setupSocketIO();

        this.isActive = true;
        return this;
    }

    async stop(): Promise<boolean> {
        if (!this.isActive || !this.serverInstance) return false;

        try {
            this.serverInstance.close(() => console.log('Server connections closed.'));
            this.app.removeAllListeners();
            this.serverInstance = null;

            await this.disconnectFromMongoDB();
            this.isActive = false;

            console.log('Server stopped!');
            return true;
        } catch (error) {
            console.error(`Failed to stop server: ${error}`);
            return false;
        }
    }

    private configureOptions(): void {
        if (this.CONFIG.options?.disableLogs) {
            console.log = () => {};
            console.debug = () => {};
            console.error = () => {};
            console.warn = () => {};
            console.info = () => {};
        }
    }

    private initializeHttpServer(): void {
        this.serverInstance = this.CONFIG.options?.serverless
            ? new HttpServer(this.app)
            : this.app.listen(this.CONFIG.port, () => {
                  console.log(`ChatServer is running on port ${this.CONFIG.port}`);
              });

        this.io = new SocketIOServer(this.serverInstance, {
            cors: {
                origin: 'http://192.168.0.242:5173',
                methods: ['GET', 'POST'],
            },
        });
        this.setupErrorListeners();
    }

    private async connectToMongoDB(): Promise<void> {
        if (!process.env.MONGO_URI) {
            throw new Error('MONGO_URI is not defined');
        }
        try {
            await mongoose.connect(process.env.MONGO_URI);
            console.log('Connected to MongoDB');
        } catch (error) {
            console.error('Failed to connect to MongoDB:', error);
            process.exit(1);
        }
    }

    private async disconnectFromMongoDB(): Promise<void> {
        if (mongoose.connection.readyState === 1) {
            try {
                await mongoose.disconnect();
                console.log('Disconnected from MongoDB');
            } catch (error) {
                console.error('Failed to disconnect from MongoDB:', error);
            }
        } else {
            console.warn('MongoDB connection is not active.');
        }
    }

    private setupMiddlewares(): void {
        this.CONFIG.middlewares.forEach((middleware) => this.app.use(middleware));
    }

    private setupRoutes(): void {
        if (!this.io) throw new Error('Socket.IO instance is not initialized');

        this.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
        this.app.use('/chat', router(this.CONFIG, this.io));
    }

    private setupSocketIO(): void {
        if (!this.io) throw new Error('Socket.IO instance is not initialized');

        this.io.on('connection', (socket: Socket) => {
            console.log(`Client connected: ${socket.id}`);

            socket.on('disconnect', (reason) => {
                console.log(`Client disconnected: ${socket.id} (${reason})`);
            });
        });

        console.log('Socket.IO initialized');
    }

    private setupErrorListeners(): void {
        this.serverInstance?.on('error', (error: NodeJS.ErrnoException) => {
            if (error.code === 'EADDRINUSE') {
                console.error(`Port ${this.CONFIG.port} is already in use.`);
                process.exit(1);
            } else {
                console.error('Server encountered an error:', error);
            }
        });
    }
}

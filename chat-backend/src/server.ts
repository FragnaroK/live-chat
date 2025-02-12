import type { ServerConfig } from '@Interface/config';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './apidoc.json';
import pinoHttp from 'pino-http';
import Logger from '@Util/logger';
import express from 'express';
import { Server as HttpServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import router from '@Routes';
import DEFAULT_SERVER_SETTINGS from '@Config/server.default.config';
import MongoConnection from '@Server/db/mongo/connection';
import cors from 'cors';
import auth from '@Middleware/http/auth';
import responseHelpers from '@Middleware/http/response';
import deepMerge from '@Util/deepMerge';
import getEnv from '@Util/getEnv';

export class ChatServer {
    private readonly mongoInstance: MongoConnection;
    private readonly middlewares;
    private readonly log =
        getEnv(process.env.LOGGING) === 'true' ? Logger('internal', getEnv(process.env.DEBUG) === 'true', 'CHAT_SERVER') : undefined;
    private readonly loggerMiddleware =
        getEnv(process.env.LOGGING) === 'true' ? [pinoHttp({ logger: Logger('middleware', getEnv(process.env.DEBUG) === 'true', 'API') })] : [];

    private serverInstance: HttpServer | null = null;
    private socketInstance: SocketIOServer | null = null;

    public readonly app: express.Application = express();
    public readonly CONFIG: ServerConfig;

    public isActive: boolean = false;

    constructor(c: Partial<ServerConfig>) {
        const config = deepMerge<ServerConfig>(DEFAULT_SERVER_SETTINGS, c);
        this.mongoInstance = new MongoConnection(config.mongoURI);
        this.CONFIG = config;
        this.middlewares = [
            ...this.loggerMiddleware,
            cors(config.cors),
            express.urlencoded({ extended: true }),
            express.json(),
            responseHelpers(this.log),
            auth(this.log),
        ];
    }

    async start(): Promise<this> {
        if (this.isActive) return this;

        await this.mongoInstance.connect(() => {
            this.initServer();
            this.isActive = true;
        });

        return this;
    }

    async stop(): Promise<boolean> {
        if (!this.isActive || !this.serverInstance) return false;

        try {
            this.serverInstance.close(() => this.log?.i('Server connections closed.'));
            this.app.removeAllListeners();
            this.serverInstance = null;

            this.mongoInstance?.close((err) => {
                this.log?.e('Failed to disconnect from MongoDB:', err);
                throw new Error('Failed to disconenct from MongoDB');
            });

            this.isActive = false;

            this.log?.i('Server stopped!');
            return true;
        } catch (error) {
            this.log?.e(`Failed to stop server: ${error}`);
            return false;
        }
    }

    private initServer(): void {
        // Render extra setup: set trust proxy to true
        this.app.set('trust proxy', true);

        // Setup Middlewares
        this.middlewares.forEach((middleware) => this.app.use(middleware));

        // Start Servers
        this.serverInstance = this.app.listen(this.CONFIG.port, () => {
            this.log?.info(`ChatServer is running on port ${this.CONFIG.port}`);
        });

        this.socketInstance = new SocketIOServer(this.serverInstance, {
            cors: this.CONFIG.cors,
        });

        // Setup routes
        this.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
        this.app.use('/chat', router(this.CONFIG, 'chat', this.socketInstance));

        // Server error listener
        this.serverInstance.on('error', (error: NodeJS.ErrnoException) => {
            if (error.code === 'EADDRINUSE') {
                this.log?.e(`Port ${this.CONFIG.port} is already in use.`);
                process.exit(1);
            } else {
                this.log?.e('Server encountered an error:', error);
            }
        });
    }
}

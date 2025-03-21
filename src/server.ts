import type { IServerConfig } from '@Interface/config';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './apidoc.json';
import express from 'express';
import { Server as HttpServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import router from '@Routes';
import MongoConnection from '@Server/db/mongo/connection';
import cors from 'cors';
import auth from '@Middleware/http/auth';
import responseHelpers from '@Middleware/http/response';
import deepMerge from '@Util/deepMerge';
import { API } from '@Server/constants';
import DefaultConfig from '@Server/config';

/**
 * Port, mongodb and cors origin are set using env variables by default.
 * For more info, see src/config/server.config.ts
 */
export class ChatServer {
    private readonly middlewares;
    private readonly mongoInstance: MongoConnection;

    private readonly log = DefaultConfig.Logger.CHAT_SERVER;
    private readonly loggerMiddleware = DefaultConfig.Logger.MIDDLEWARE;

    private serverInstance: HttpServer | null = null;
    private socketInstance: SocketIOServer | null = null;

    public readonly app: express.Application = express();
    public readonly CONFIG: IServerConfig;

    public isActive: boolean = false;

    constructor(c: Partial<IServerConfig>) {
        const config = deepMerge<IServerConfig>(DefaultConfig.Server, c);
        this.mongoInstance = new MongoConnection(config.mongoURI);
        this.CONFIG = config;
        this.middlewares = [
            ...(this.loggerMiddleware ? [this.loggerMiddleware] : []),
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
            if (!this.isActive) { // Prevents multiple server instances and server restart on mongo connection error
                this.initServer();
                this.isActive = true;
            }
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
        // Extra setup for render: set trust proxy to true
        this.app.set('trust proxy', 3);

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
        this.app.use(API.DOCS.path, swaggerUi.serve, swaggerUi.setup(swaggerDocument));
        this.app.use(API.ROOT.path, router(this.CONFIG, this.socketInstance));

        // TODO: Add feature to check server health
        this.app.get(API.HEALTH.path, (req, res) => {
            res.status(200).send('OK');
        });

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

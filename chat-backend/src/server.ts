import express from 'express';
import mongoose from 'mongoose';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './apidoc.json';
import type { LimiterConfig, ServerConfig } from '@Types';
import router from './routes';
import type { Server } from 'http';

export class ChatServer {
    public CONFIG: ServerConfig;
    public isActive: boolean = false;
    public readonly app: express.Application = express();

    private serverInstance: Server | null = null;
    private readonly LIMITER: LimiterConfig = {
        waitTime: 1000,
        maxMessages: 200,
        maxUsernameLength: 40,
        maxUserMessages: 5,
        maxMessageLength: 200,
    };

    constructor(config: ServerConfig) {
        const limiter = { ...this.LIMITER, ...config.limiter };
        this.CONFIG = { ...config, limiter };
    }

    async start() {
        if (this.isActive) return this;

        this.optionsHandler();
        await this.connect_to_mongo();
        this.init_middlewares();
        this.init_routes();

        console.log('Starting server with env:', process.env.NODE_ENV);
        this.serverInstance = this.app.listen(this.CONFIG.port, () => {
            console.log(`ChatServer is running on port ${this.CONFIG.port}`);
            this.init_listeners();
        });

        this.isActive = true;

        return this;
    }

    async stop() {
        try {
            if (!this.serverInstance) throw new Error('serverInstance is undefined');
            if (!this.isActive) return false;

            this.serverInstance.close(() => {
                console.log('Server connections closed.');
            });
            this.serverInstance.closeIdleConnections();
            this.serverInstance.closeAllConnections();

            this.app.removeAllListeners();

            this.serverInstance = null;
            this.isActive = false;

            await this.discconect_from_mongo();
            console.log('Server stopped!');
            return true;
        } catch (err) {
            console.error(`Server did not stop: ${err}`);
            return false;
        }
    }

    private optionsHandler() {
        if (this.CONFIG.options?.disableLogs) {
            console.log = () => {};
            console.debug = () => {};
            console.error = () => {};
            console.warn = () => {};
            console.info = () => {};
        }
    }

    private async connect_to_mongo() {
        try {
            if (!process.env.MONGO_URI) throw new Error('MONGO_URI is not defined');
            else {
                await mongoose.connect(process.env.MONGO_URI);
                console.log('Connected to MongoDB');
            }
        } catch (error) {
            console.error('Error connecting to MongoDB:', error);
            process.exit(1);
        }
    }

    private async discconect_from_mongo() {
        try {
            if (mongoose.connection.readyState !== 1) {
                console.warn('MongoDB connection is not active.');
            } else {
                await mongoose.disconnect();
                console.log('Disconnected from MongoDB');
            }
        } catch (error) {
            console.error('Error disconnecting from MongoDB:', error);
        }
    }

    private init_listeners() {
        try {
            this.serverInstance?.on('error', (err: any) => {
                if (err.code === 'EADDRINUSE') {
                    console.error(`Port ${this.CONFIG.port} is already in use.`);
                    process.exit(1);
                }
            });
        } catch (err) {
            console.error('Could not init server listeners');
        }
    }

    private init_middlewares() {
        this.CONFIG.middlewares.forEach((middleware) => {
            this.app.use(middleware);
        });
    }

    private init_routes() {
        this.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
        this.app.use('/chat', router(this.CONFIG));
    }
}

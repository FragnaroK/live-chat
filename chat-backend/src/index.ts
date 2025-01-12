import { ChatServer } from './server';
import dotenv from 'dotenv';
import cors from 'cors';
import express from 'express';

dotenv.config({ path: ['.env', `.env.${process.env.NODE_ENV}`] });

const corsOptions: cors.CorsOptions | cors.CorsOptionsDelegate<cors.CorsRequest> = {
    origin: 'http://192.168.0.242:5173',
    methods: ['GET', 'POST'],
};

const server = new ChatServer({
    port: process.env.PORT ?? 5000,
    mongoURI: process.env.MONGO_URI ?? '',
    middlewares: [cors(corsOptions), express.urlencoded({ extended: true }), express.json()],
    limiter: {
        maxMessages: 100,
        maxUserMessages: 50,
        maxUsernameLength: 100,
        maxMessageLength: 1000,
        waitTime: 30 * 1000,
    },
    options: { logs: process.env.LOGGING === 'true' },
});

export default server.start();

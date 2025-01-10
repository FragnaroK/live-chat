import { ChatServer } from '../server';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import express from 'express';

dotenv.config({ path: ['.env', `.env.${process.env.NODE_ENV}`] });

const corsOptions: cors.CorsOptions | cors.CorsOptionsDelegate<cors.CorsRequest> = {
    origin: 'http://192.168.0.242:5173',
    methods: ['GET', 'POST'],
};

const server = new ChatServer({
    port: process.env.PORT ?? 5000,
    mongoURI: process.env.MONGO_URI ?? '',
    middlewares: [cors(corsOptions), express.urlencoded({ extended: true }), express.json(), morgan(':method :url :status :response-time ms - :res[content-length]', { skip: (req, res) => process.env.LOGGING === 'false' })],
    limiter: {
        maxMessages: 100,
        maxUserMessages: 50,
        maxUsernameLength: 100,
        maxMessageLength: 1000,
        waitTime: 30 * 1000,
    },
    options: {
        disableLogs: process.env.LOGGING === 'false',
        serverless: process.env.NODE_ENV === 'production',
    },
});

export default server.app;

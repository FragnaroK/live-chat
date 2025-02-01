import { ChatServer } from './server';
import dotenv from 'dotenv';

dotenv.config({ path: ['.env', `.env.${process.env.NODE_ENV}`] });

const server = new ChatServer({
    port: process.env.PORT ?? 5000,
    mongoURI: process.env.MONGO_URI ?? '',
    cors: {
        origin: process.env.ORIGIN.split(',') ?? '',
    },
    options: {
        limiter: {
            maxMessages: 100,
            maxUserMessages: 50,
            maxUsernameLength: 100,
            maxMessageLength: 1000,
            waitTime: 30 * 1000,
        },
    },
});

export default server.start();

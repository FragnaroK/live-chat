import { ChatServer } from './server';
import dotenv from 'dotenv';
import getEnv from './utils/getEnv';

dotenv.config({ path: ['.env', `.env.${process.env.NODE_ENV}`] });

const server = new ChatServer({
    port: getEnv(process.env.PORT),
    mongoURI: getEnv(process.env.MONGO_URI),
    cors: {
        origin: getEnv(process.env.ORIGIN).split(','),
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

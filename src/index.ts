import '@Server/dotenv';
import { ChatServer } from '@Server';

const server = new ChatServer({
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

// TODO: Check loggers reinitialization on each request

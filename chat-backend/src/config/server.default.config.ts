import { LimiterConfig } from '@/interfaces/config';
import getEnv from '@/utils/getEnv';
import cors from 'cors';

const DEFAULT_PORT = getEnv<number>(process.env.PORT, 5000);
const DEFAULT_MONGO_URI = getEnv(process.env.MONGO_URI);

const DEFAULT_LIMITER: LimiterConfig = {
    waitTime: 1000,
    maxMessages: 200,
    maxUsernameLength: 40,
    maxUserMessages: 5,
    maxMessageLength: 200,
};

const DEFAULT_CORS_SETTINGS: cors.CorsOptions | cors.CorsOptionsDelegate<cors.CorsRequest> = {
    origin: ['http://192.168.0.242:5173'],
    methods: ['GET', 'POST'],
};

const DEFAULT_SERVER_SETTINGS = {
    port: DEFAULT_PORT,
    mongoURI: DEFAULT_MONGO_URI,
    options: {
        limiter: DEFAULT_LIMITER,
    },
    cors: DEFAULT_CORS_SETTINGS,
};

export default DEFAULT_SERVER_SETTINGS;

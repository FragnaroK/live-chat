import { LimiterConfig } from '@Config';
import cors from 'cors';

const DEFAULT_LIMITER: LimiterConfig = {
    waitTime: 1000,
    maxMessages: 200,
    maxUsernameLength: 40,
    maxUserMessages: 5,
    maxMessageLength: 200,
};

const CORS_SETTINGS: cors.CorsOptions | cors.CorsOptionsDelegate<cors.CorsRequest> = {
    origin: 'http://192.168.0.242:5173',
    methods: ['GET', 'POST'],
};

export default {
    DEFAULT_LIMITER,
    CORS_SETTINGS,
};

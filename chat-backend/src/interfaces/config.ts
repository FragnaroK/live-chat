import cors from 'cors';
export interface ServerConfigExtras {
    logs?: boolean;
    serverless?: boolean;
    limiter: LimiterConfig;
}

export interface LimiterConfig {
    waitTime: number;
    maxMessages: number;
    maxUsernameLength: number;
    maxUserMessages: number;
    maxMessageLength: number;
}

export interface ServerConfig {
    port: number | string;
    mongoURI: string;
    cors?: cors.CorsOptions;
    options?: ServerConfigExtras;
}

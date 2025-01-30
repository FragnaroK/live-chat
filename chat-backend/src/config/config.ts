export interface ServerConfigExtras {
    logs?: boolean;
    serverless?: boolean;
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
    limiter: LimiterConfig;
    options?: ServerConfigExtras;
}

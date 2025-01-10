import type { Request } from 'express';

// Request related types --------------------------------------------
export interface ChatMessageSchema {
    user: ChatUserSchema;
    message: string;
    timestamp: string;
}

export interface ChatUserSchema {
    username: string;
    userId: string;
    color: string;
}

export interface ChatMessageRequest extends Request<Record<string, unknown>, any, Omit<ChatMessageSchema, 'timestamp'>> {}
export interface ChatUserRequest extends Request<Record<string, unknown>, any, Omit<ChatUserSchema, 'userId'>> {}

// Response related types --------------------------------------------

// Express related types --------------------------------------------

export interface ServerConfigOptions {
    disableLogs?: boolean;
    serverless?: boolean;
}

export interface ServerConfig {
    port: number | string;
    mongoURI: string;
    middlewares: any[];
    limiter: LimiterConfig;
    options?: ServerConfigOptions;
}

export interface LimiterConfig {
    waitTime: number;
    maxMessages: number;
    maxUsernameLength: number;
    maxUserMessages: number;
    maxMessageLength: number;
}

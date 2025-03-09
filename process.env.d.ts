declare global {
    namespace NodeJS {
        interface ProcessEnv {
            [key: string]: string | undefined;
            PORT: string;
            LOGGING: string;
            DEBUG: string;
            AUTH_BYPASS: string;
            MONGO_URI: string;
            ORIGIN: string;
            JWT_KEY: string;
        }
    }
}

export {};

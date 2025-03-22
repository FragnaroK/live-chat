import createLogger from '@Server/utils/logger';
import getEnv from '@Util/getEnv';

export default abstract class Base {
    protected static get isTest(): boolean {
        return getEnv('NODE_ENV', process.env.NODE_ENV) === 'test';
    }

    protected static get isProd(): boolean {
        return getEnv('NODE_ENV', process.env.NODE_ENV) === 'production';
    }

    protected static get isDev(): boolean {
        return getEnv('NODE_ENV', process.env.NODE_ENV) === 'development';
    }

    protected static get isDebug(): boolean {
        return getEnv<boolean>('DEBUG', process.env.DEBUG, false);
    }

    protected static get isLogging(): boolean {
        return getEnv<boolean>('LOGGING', process.env.LOGGING, false);
    }
    protected get isTest(): boolean {
        return getEnv('NODE_ENV', process.env.NODE_ENV) === 'test';
    }

    protected get isProd(): boolean {
        return getEnv('NODE_ENV', process.env.NODE_ENV) === 'production';
    }

    protected get isDev(): boolean {
        return getEnv('NODE_ENV', process.env.NODE_ENV) === 'development';
    }

    protected get isDebug(): boolean {
        return getEnv<boolean>('DEBUG', process.env.DEBUG, false);
    }

    protected get isLogging(): boolean {
        return getEnv<boolean>('LOGGING', process.env.LOGGING, false);
    }
}

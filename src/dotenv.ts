import dotenvx from '@dotenvx/dotenvx';

/**
 * Because static imports are resolved before any code is executed, 
 * if I load dotenvx at the main entry point (e.g. index.ts), 
 * any module imported before the configuration is applied could lose the updated environment.
 */

dotenvx.config({
    path: ['.env', `.env.${process.env.NODE_ENV}`],
    overload: true,
});

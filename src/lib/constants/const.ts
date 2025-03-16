import Logger from "node-logger-web";

const logger = new Logger("APP", import.meta.env.VITE_LOGGING === 'true')

const Const = {
    logger,
} as const

export default Const;
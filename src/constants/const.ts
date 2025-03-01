import Logger from "node-logger-web";

const logger = new Logger("APP", import.meta.env.VITE_LOGGING === 'true')

const storage = {
    chat: "fcan_live_chat",
    settings: "fcan_live_chat_settings"
} as const

const Const = {
    logger,
    storage
} as const

export default Const;
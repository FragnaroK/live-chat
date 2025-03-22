import { ILimiterConfig } from '@Server/interfaces/config';

const Limiter: ILimiterConfig = {
    waitTime: 1000,
    maxMessages: 200,
    maxUsernameLength: 40,
    maxUserMessages: 5,
    maxMessageLength: 200,
} as const;

export default Limiter;

import ChatUser from '@Model/user';
import { ChatMessageSchema, ChatUserSchema, CleanChatUserSchema } from '@Interface/schemas';
import ChatMessage from '@Model/message';
import createDOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';
import randomColor from '@Util/randomColor';
import DefaultConfig from '@Server/config';
import jwt from 'jsonwebtoken';
import getEnv from '@Server/utils/getEnv';
import AppError from './error';
import JWT from './jwt';

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

class ChatUserUtil {
    private static readonly validUsernameRegex = /^[a-zA-Z0-9_\-\.]+$/; // Letters, numbers, _, -, . 

    static readonly create = async (username: string, password: string): Promise<Omit<ChatUserSchema, 'password'>> => {
        const jwt_secret = getEnv(process.env.JWT_KEY);

        if (!jwt_secret.trim()) throw new AppError('ENV_NOT_FOUND', 'INTERNAL_ERROR', 'JWT secret unavailable');

        let uuid = crypto.randomUUID();

        while ((await ChatUser.exists({ userId: uuid })) !== null) {
            uuid = crypto.randomUUID();
        }

        const newUser = new ChatUser({
            username,
            password,
            userId: uuid,
            color: randomColor(),
        });

        await newUser.save();

        // Gets user with token
        const userWithToken = JWT.getToken(newUser.toObject());

        // Removes password key from user object
        const cleanUser = ChatUserUtil.cleanUser(userWithToken);

        return cleanUser;
    };

    static isValidUsername(username: string, maxLength: number = DefaultConfig.Limiter.maxUsernameLength): boolean {
        return username.length <= maxLength && this.validUsernameRegex.test(username);
    }

    static readonly cleanUser = ({ username, userId, token, color }: ChatUserSchema): CleanChatUserSchema => ({
        username,
        userId,
        token,
        color,
    });

    static readonly isValid = (user: Partial<ChatUserSchema>) => {
        return user.userId && user.username && user.color;
    };

    static readonly itExists = async (username: string) => {
        return await ChatUser.exists({ username });
    };
}

class ChatMessageUtil {
    private static readonly sanitize = (message: string, maxLength: number): string => {
        if (message.length > maxLength) {
            message = message.substring(0, maxLength); // Trim message to max length
        }

        const sanitized = DOMPurify.sanitize(message);

        return !sanitized.trim() ? 'User message deleted due to forbidden content' : sanitized;
    };

    static readonly create = async (
        user: ChatMessageSchema['user'],
        message: string,
        maxLength = DefaultConfig.Limiter.maxMessageLength,
    ) => {
        const sanitizedMessage = this.sanitize(message, maxLength);

        const msg = new ChatMessage({
            user,
            message: sanitizedMessage,
            timestamp: Date.now().toString(),
        });

        await msg.save();

        return msg.toObject();
    };
}

const ChatUtil = {
    message: ChatMessageUtil,
    user: ChatUserUtil,
};

export default ChatUtil;

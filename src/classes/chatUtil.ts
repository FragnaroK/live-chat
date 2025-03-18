import ChatUser from '@Model/user';
import { ChatUserSchema, CleanChatUserSchema } from '@Interface/schemas';
import ChatMessage from '@Model/message';
import createDOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';
import randomColor from '@Util/randomColor';
import DefaultConfig from '@Server/config';
import AppError from './error';
import JWT from './jwt';
import BcryptService from '@Service/bcrypt';

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

class ChatUserUtil {
    private static readonly validUsernameRegex = /^[a-zA-Z0-9_\-\.]+$/; // Letters, numbers, _, -, .

    static readonly create = async (username: string, password: string): Promise<Omit<ChatUserSchema, 'password'>> => {
        try {
            const hashedPassword = await this.hashPassword(password);

            const newUser = new ChatUser({
                username,
                password: hashedPassword,
                userId: await this.generateUserId(),
                color: randomColor(),
            });

            await newUser.save();

            // Gets user with token
            const userWithToken = JWT.create(newUser.toObject());

            // Removes password key from user object
            const cleanUser = ChatUserUtil.cleanUser(userWithToken);

            return cleanUser;
        } catch (error) {
            throw new AppError('APP_ERROR', 'INTERNAL_ERROR', 'An error arised during token or user creation', {
                data: error,
            });
        }
    };

    static async generateUserId(): Promise<string> {
        let uuid = crypto.randomUUID();

        while ((await ChatUser.exists({ userId: uuid })) !== null) {
            uuid = crypto.randomUUID();
        }

        return uuid;
    }

    static isValidUsername(username: string, maxLength: number = DefaultConfig.Limiter.maxUsernameLength): boolean {
        return username.length <= maxLength && this.validUsernameRegex.test(username);
    }

    static readonly cleanUser = ({ username, userId, token, color }: ChatUserSchema): CleanChatUserSchema => ({
        username,
        userId,
        token,
        color,
    });

    static readonly isTokenOwner = (user: Partial<ChatUserSchema>, tokenPayload: unknown): boolean => {
        if (!ChatUserUtil.isUser(tokenPayload)) return false;
        const userFromToken: CleanChatUserSchema = tokenPayload;
        return (
            user.username === userFromToken.username &&
            user.userId === userFromToken.userId &&
            user.color === userFromToken.color
        );
    };

    static readonly isUser = (value: unknown): value is ChatUserSchema => {
        if (!value || typeof value !== 'object') return false;

        const keys = Object.keys(value);

        return keys.includes('userId') && keys.includes('username') && keys.includes('color');
    };

    static readonly itExists = async (username: string) => {
        return await ChatUser.exists({ username });
    };

    static readonly hashPassword = async (password: string): Promise<string> => {
        return await BcryptService.hashPassword(password);
    };
    
    static readonly comparePasswords = async (password: string, hashedPassword: string): Promise<boolean> => {
        return await BcryptService.comparePasswords(password, hashedPassword);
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
        user: CleanChatUserSchema,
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

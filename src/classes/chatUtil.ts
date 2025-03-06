import ChatUser from '@Model/user';
import { ChatUserSchema } from '@Interface/schemas';
import ChatMessage from '@Model/message';
import createDOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';
import randomColor from '@Util/randomColor';

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

class ChatUserUtil {
    private static readonly validUsernameRegex = /^[a-zA-Z0-9_\-\.]+$/; // Letters, numbers, _, -, .
    private static readonly maxUsernameLength = 20;

    static isValidUsername(username: string, maxLength: number = this.maxUsernameLength): boolean {
        return username.length <= maxLength && this.validUsernameRegex.test(username);
    }

    static readonly create = async (username: string) => {
        let uuid = crypto.randomUUID();

        while ((await ChatUser.exists({ uuid })) !== null) {
            uuid = crypto.randomUUID();
        }

        const newUser = new ChatUser({
            username,
            userId: uuid,
            color: randomColor(),
        });

        await newUser.save();

        return newUser;
    };

    static readonly isValid = (user: Partial<ChatUserSchema>) => {
        return user.userId && user.username && user.color;
    };
}

class ChatMessageUtil {
    private static readonly maxMessageLength = 500;

    private static sanitize(message: string, maxLength: number): string {
        if (message.length > maxLength) {
            message = message.substring(0, maxLength); // Trim message to max length
        }

        const sanitized = DOMPurify.sanitize(message);

        return !sanitized.trim() ? 'User message deleted due to forbidden content' : sanitized;
    }

    static readonly create = async (user: ChatUserSchema, message: string, maxLength = this.maxMessageLength) => {
        const sanitizedMessage = this.sanitize(message, maxLength);

        const msg = new ChatMessage({
            user,
            message: sanitizedMessage,
            timestamp: Date.now().toString(),
        });

        await msg.save();

        return msg;
    };
}

const ChatUtil = {
    message: ChatMessageUtil,
    user: ChatUserUtil,
};

export default ChatUtil;

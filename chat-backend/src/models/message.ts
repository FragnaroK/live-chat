import { Schema, model, type Document } from 'mongoose';
import type { ChatMessageSchema, ChatUserSchema } from '@Types';
import ChatUser from './user';
import formatDate from '@Utils/formatDate';

interface IChatMessage extends Document, ChatMessageSchema {}

const chatMessageSchema = new Schema<IChatMessage>({
    user: ChatUser.schema,
    message: { type: String, required: true },
    timestamp: { type: String, default: Date.now.toString() },
});

const ChatMessage = model<IChatMessage>('ChatMessage', chatMessageSchema);

export class MessageModelUtils {
    static validateMessage(maxUsernameLength: number, maxMessageLength: number, user?: ChatUserSchema, message?: string) {
        if (!user || !message) {
            return 'User and message are required';
        }

        if (message.length < 1) {
            return 'Message is empty';
        }

        if (user.username.length > maxUsernameLength || message.length > maxMessageLength) {
            return 'User or message is too long';
        }

        if (user.username.includes(' ')) {
            return 'User cannot contain spaces';
        }

        return null;
    }

    static async create(user: ChatUserSchema, message: string) {
        const msg = new ChatMessage({
            user,
            message,
            timestamp: formatDate(new Date().toString()),
        });

        await msg.save();

        return msg;
    }
}

export default ChatMessage;

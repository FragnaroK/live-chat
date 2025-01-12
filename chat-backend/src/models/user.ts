import { Schema, model, type Document } from 'mongoose';
import type { ChatUserSchema } from '@/types';

export interface IChatUser extends Document, ChatUserSchema {}

const chatUserSchema = new Schema<IChatUser>({
    username: { type: String, required: true },
    userId: { type: String, required: true },
    color: { type: String, required: true },
});

const ChatUser = model<IChatUser>('chatUser', chatUserSchema);

export class UserModelUtils {
    static isUnique(uuid: string, users: ChatUserSchema[]): boolean {
        for (const element of users) {
            if (element.userId === uuid) {
                return false;
            }
        }

        return true;
    }

    static async createUserObject(username: string, color: string) {
        let uuid = crypto.randomUUID();
        const users = await ChatUser.find();

        while (!UserModelUtils.isUnique(uuid, users)) {
            uuid = crypto.randomUUID();
        }

        const newUser = new ChatUser({
            username,
            userId: uuid,
            color,
        });

        await newUser.save();

        return newUser;
    }

    static isValid(user: Partial<ChatUserSchema>) {
        return user.userId && user.username && user.color;
    }
}

export default ChatUser;

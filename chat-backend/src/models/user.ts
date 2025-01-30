import { Schema, model, type Document } from 'mongoose';
import type { ChatUserSchema } from '@Interface/schemas';

export interface IChatUser extends Document, ChatUserSchema {}

const chatUserSchema = new Schema<IChatUser>({
    username: { type: String, required: true },
    userId: { type: String, required: true },
    color: { type: String, required: true },
});

const ChatUser = model<IChatUser>('chatUser', chatUserSchema);

export default ChatUser;

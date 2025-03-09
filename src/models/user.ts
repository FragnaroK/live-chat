import { Schema, model, type Document } from 'mongoose';
import type { ChatUserSchema } from '@Interface/schemas';

export interface MChatUser extends Document, ChatUserSchema {}

const chatUserSchema = new Schema<MChatUser>({
    username: { type: String, required: true },
    userId: { type: String, required: true },
    color: { type: String, required: true },
    password: { type: String, required: true },
});

const ChatUser = model<MChatUser>('chatUser', chatUserSchema);

export default ChatUser;

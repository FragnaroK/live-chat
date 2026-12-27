import { Schema, model, type Document } from 'mongoose';
import type { ChatUserSchema, CleanChatUserSchema } from '@Interface/schemas';

export interface MChatUser extends Document, ChatUserSchema {}
export interface MCleanChatUser extends Document, Omit<CleanChatUserSchema, 'token'> {}

const chatUserSchema = new Schema<MChatUser>({
    username: { type: String, required: true },
    userId: { type: String, required: true },
    color: { type: String, required: true },
    password: { type: String, required: true },
});

const cleanChatUserSchema = new Schema<MCleanChatUser>({
    username: { type: String, required: true },
    userId: { type: String, required: true },
    color: { type: String, required: true },
});

const ChatUser = model<MChatUser>('chatUser', chatUserSchema);
const CleanChatUser = model<MCleanChatUser>('cleanChatUser', cleanChatUserSchema);

export { CleanChatUser };
export default ChatUser;

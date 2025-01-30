import { Schema, model, type Document } from 'mongoose';
import type { ChatMessageSchema, ChatUserSchema } from '@Interface/schemas';
import formatDate from '@Util/formatDate';
import ChatUser from './user';

interface IChatMessage extends Document, ChatMessageSchema {}

const chatMessageSchema = new Schema<IChatMessage>({
    user: ChatUser.schema,
    message: { type: String, required: true },
    timestamp: { type: String, default: Date.now.toString() },
});

const ChatMessage = model<IChatMessage>('ChatMessage', chatMessageSchema);

export default ChatMessage;

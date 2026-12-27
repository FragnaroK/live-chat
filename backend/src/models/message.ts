import { Schema, model, type Document } from 'mongoose';
import type { ChatMessageSchema } from '@Interface/schemas';
import { CleanChatUser } from '@Model/user';

interface IChatMessage extends Document, ChatMessageSchema {}

const chatMessageSchema = new Schema<IChatMessage>({
    user: CleanChatUser.schema,
    message: { type: String, required: true },
    timestamp: { type: String, default: Date.now().toString() },
});

const ChatMessage = model<IChatMessage>('chatMessage', chatMessageSchema);

export default ChatMessage;

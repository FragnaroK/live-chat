import { Schema, model, type Document } from 'mongoose';
import type { ChatMessageSchema } from '@Interface/schemas';
import ChatUser from '@Model/user';

interface IChatMessage extends Document, ChatMessageSchema {}

const chatMessageSchema = new Schema<IChatMessage>({
    user: ChatUser.schema,
    message: { type: String, required: true },
    timestamp: { type: String, default: Date.now().toString() },
});

const ChatMessage = model<IChatMessage>('chatMessage', chatMessageSchema);

export default ChatMessage;

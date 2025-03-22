import { Values } from '@Server/constants';
import { ChatMessageSchema, CleanChatUserSchema } from './schemas';

export type StatusKeys = keyof typeof Values.HttpStatus;

export interface ChatUserResponseData extends Partial<CleanChatUserSchema> {}
export interface ChatMessageResponseData extends ChatMessageSchema {}

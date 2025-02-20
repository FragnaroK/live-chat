import type { Request } from 'express';
import type { ChatMessageSchema, ChatUserSchema } from '@Interface/schemas';

export interface IChatMessageRequest extends Request<Record<string, unknown>, any, Omit<ChatMessageSchema, 'timestamp'>> {}
export interface IChatUserRequest extends Request<Record<string, unknown>, any, Omit<ChatUserSchema, 'userId' | 'color'>> {}
export interface IServerRequest extends Request<Record<string, unknown>, any, Partial<ChatUserSchema & ChatMessageSchema>> {}

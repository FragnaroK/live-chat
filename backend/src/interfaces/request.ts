import type { Request } from 'express';
import type { ChatMessageSchema, ChatUserSchema } from '@Interface/schemas';

export interface IServerRequest extends Request<Record<string, unknown>, any, Partial<ChatUserSchema & ChatMessageSchema>> {}

export interface ChatMessageRequestData extends Partial<Omit<ChatMessageSchema, 'timestamp'>> {}
export interface ChatUserRequestData extends Partial<ChatUserSchema> {}

export type QueryReasonHeader = 'NEW' | 'QUERY';

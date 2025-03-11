export interface ChatUserSchema {
    username: string;
    userId: string;
    color: string;
    password: string;
    token?: string;
}

export interface CleanChatUserSchema extends Omit<ChatUserSchema, 'password'> {}

export interface ChatMessageSchema {
    user: NonNullable<CleanChatUserSchema>;
    message: string;
    timestamp: string;
}

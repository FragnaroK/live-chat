export interface ChatUserSchema {
    username: string;
    userId: string;
    color: string;
    password: string;
    token?: string;
}

export interface CleanChatUserSchema extends Omit<ChatUserSchema, 'password'> {}

export interface ChatMessageSchema {
    user: Omit<CleanChatUserSchema, "token">;
    message: string;
    timestamp: string;
}

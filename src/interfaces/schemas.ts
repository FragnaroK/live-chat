export interface ChatMessageSchema {
    user: Omit<ChatUserSchema, "password">;
    message: string;
    timestamp: string;
}

export interface ChatUserSchema {
    username: string;
    userId: string;
    color: string;
    token?: string;
    password?: string;
}

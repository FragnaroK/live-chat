export interface ChatMessageSchema {
    user: ChatUserSchema;
    message: string;
    timestamp: string;
}

export interface ChatUserSchema {
    username: string;
    userId: string;
    color: string;
}

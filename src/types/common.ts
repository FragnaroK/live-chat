import { CSSProperties, ReactNode } from "react";

export interface DefaultProps<Children = ReactNode> {
	user: ChatUser;
	children?: Children;
	className?: string;
	id?: string;
}

export type ExtendedCSSProperties = CSSProperties & { [key: string]: string };

export type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] };


// User

export interface ChatUser {
    username: string;
    userId: string;
    color: string;
    token?: string;
} 

export interface ChatUserCredentials extends Partial<ChatUser> {
	password?: string;
}
export type CredentialsFunction = (user: ChatUserCredentials) => void;


// Message

export interface ChatMessage {
	user: ChatUser;
	message: string;
	timestamp: string;
	_id: string;
}

export interface NewChatMessage extends Omit<ChatMessage, "_id" | "timestamp"> {}

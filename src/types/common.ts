import { CSSProperties, ReactNode } from "react";

export interface DefaultProps<Children = ReactNode> {
	user: ChatUser;
	children?: Children;
}

export interface ChatMessage {
	user: ChatUser;
	message: string;
	timestamp: string;
	_id: string;
}

export interface ChatUser {
	username: string;
	userId: string;
	color: string;
}
 
export type ExtendedCSSProperties = CSSProperties & { [key: string]: string }

export interface IStore {
}
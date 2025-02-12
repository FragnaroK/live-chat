import { CSSProperties } from "react";

export interface DefaultProps {
	user: ChatUser;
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
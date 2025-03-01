import { ChatUser } from "@App/types/common";

export enum AuthEvent {
	CHECKING_EXISTENCE = "CHECKING_EXISTENCE",
	USER_FOUND = "USER_FOUND",
	USER_NOT_FOUND = "USER_NOT_FOUND",
	USER_CREATION_PENDING = "USER_CREATION_PENDING",
	USER_CREATION_SUCCESS = "USER_CREATION_SUCCESS",
	USER_CREATION_FAILED = "USER_CREATION_FAILED",
}

export const DefaultUser: ChatUser = {
	username: "undefined",
	color: "undefined",
	userId: ""
}

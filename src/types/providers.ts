import { SettingActionType } from "@Const/settings";
import { UserActionType } from "@Const/user";
import { ChatUser } from "@Types/common";

// Settings Context
export interface ISettings {
	[key: string]: {
		label: string;
		value: string | boolean;
	};
}

export type SettingsAction =
	| { type: SettingActionType.UPDATE_ALL; settings: ISettings }
	| { type: SettingActionType.UPDATE_SETTING; key: keyof ISettings; value: string | boolean }
	| { type: SettingActionType.LOAD_SETTINGS; settings: ISettings };

export interface SettingsContextProps {
	settings: ISettings;
}

// User Context
export interface UserContextProps {
	user: ChatUser | null;
	isChecking: boolean;
	state: UserState;
	createUser: (username: string) => void;
}

// State interface
export interface UserState {
	user: ChatUser | null;
	isChecking: boolean;
	currentState: UserActionType | null;
}

// Action types
export type UserAction =
	| { type: UserActionType; payload?: ChatUser }

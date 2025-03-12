import { SettingActionType } from "@Const/settings";
import { AuthEvent } from "@Const/user";
import { ChatUser, ChatUserCredentials} from "@Types/common";

// Settings Context
export interface ISettings {
	[key: string]: {
		label: string;
		icon?: string;
		hide?: boolean;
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

export interface ISettingsStore {
    settings: ISettings;
	setSettings: (settings: ISettings) => void;
	toggleSetting: (key: string) => void;
}

// User Context
export interface AuthContextProps {
	state: UserState;
	createUser: (user: ChatUserCredentials) => void;
}

export interface IUserStore {
	user?: ChatUser;
	setUser: (user: ChatUser) => void;
}

// State interface
export interface UserState {
	isChecking: boolean;
	isAuth: boolean;
	currentState: AuthEvent | null;
}

// Action types
export type UserAction =
	| { type: AuthEvent; payload?: ChatUser }

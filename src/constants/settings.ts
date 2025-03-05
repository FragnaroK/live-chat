import { ISettings } from "@Types/providers";


export enum SettingActionType {
	UPDATE_ALL = "UPDATE_ALL",
	UPDATE_SETTING = "UPDATE_SETTING",
	LOAD_SETTINGS = "LOAD_SETTINGS",
}

const settings: ISettings = {
	sendOnEnter: { label: "Send message on Enter", value: true },
	disableAnimations: { label: "Disable animations", value: false },
	disableAutoScroll: { label: "Disable auto scroll to new message", value: false },
	clearLocalData: { label: "Clear local data on logout", value: false },
	showMessagePreview: { label: "Preview message", value: false, hide: true}
} as const;

export default settings;

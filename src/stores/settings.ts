import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ISettings {
	[key: string]: {
		label: string;
		icon?: string;
		hide?: boolean;
		value: string | boolean;
	};
}

export interface ISettingsStore {
	settings: ISettings;
	setSettings: (settings: ISettings) => void;
	toggleSetting: (key: string) => void;
}

export const settingsStoreId = "fcan_live_chat_settings";

export const defaultSettings: ISettings = {
	sendOnEnter: { label: "Send message on Enter", value: true },
	disableAnimations: { label: "Disable animations", value: false },
	disableAutoScroll: { label: "Disable auto scroll to new message", value: false },
	clearLocalData: { label: "Clear local data on logout", value: false },
	showMessagePreview: { label: "Preview message", value: false, hide: true}
} as const;

const useSettingsStore = create<ISettingsStore>()(
	persist(
		(set, get) => ({
			settings: defaultSettings,
			setSettings: (settings) => set({ settings: { ...get().settings, ...settings } }),
			toggleSetting: (key: string) =>
				set((state) => ({
					settings: {
						...state.settings,
						[key]: {
							...state.settings[key],
							value: !state.settings[key].value,
						},
					},
				})),
		}),
		{ name: settingsStoreId },
	),
);

export default useSettingsStore;

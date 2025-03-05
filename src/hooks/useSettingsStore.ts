import DefaultSettings from "@Const/settings";
import Const from "@Const";
import { ISettingsStore } from "@Types/providers";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useSettingsStore = create<ISettingsStore>()(
    persist(
        (set, get) => ({
            settings: DefaultSettings,
            setSettings: (settings) => set({ settings: { ...get().settings, ...settings } }),
            toggleSetting: (key: string) => set({ settings: { ...get().settings, [key]: { ...get().settings[key], value: !get().settings[key].value } }})
        }),
        { name: Const.storage.settings }
    )
);
	


export default useSettingsStore;
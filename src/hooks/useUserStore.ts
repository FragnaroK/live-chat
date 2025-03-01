import Const from "@Const";
import { IUserStore } from "@Types/providers";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ChatUser } from "@App/types/common";


const useSettingsStore = create<IUserStore>()(
    persist(
        (set, get) => ({
            user: undefined,
            setUser: (user: ChatUser) => set({ user: { ...get().user, ...user } }),
        }),
        { name: Const.storage.chat }
    )
);
	


export default useSettingsStore;
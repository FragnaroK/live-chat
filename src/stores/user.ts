import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ChatUser } from "@Types/common";

export interface IUserStore {
    user?: ChatUser;
    setUser: (user: ChatUser) => void;
}

export const userStoreId = "fcan_live_chat";

const useUserStore = create<IUserStore>()(
    persist(
        (set, get) => ({
            user: undefined,
            setUser: (user: ChatUser) => set({ user: { ...get().user, ...user, token: user.token?.replace('Bearer ', '') } }),
        }),
        { name: userStoreId }
    )
);


export default useUserStore;
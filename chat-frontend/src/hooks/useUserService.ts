import { useEffect, useState, useMemo } from "react";
import { ChatUser } from "../types";
import ChatApi from "../services/ChatApi"; // Adjust the import path as needed
import Logger from "node-logger-web";

interface UserService {
	user: ChatUser | null;
	fetchUser: (userId: string) => Promise<void>;
	createUser: (username: string, color: string) => Promise<ChatUser | undefined | null>;
	setUser: (user: ChatUser) => void;
}

const log = new Logger('Hook<useUserService>', import.meta.env.DEV);

const useUserService = (): UserService => { 
	const [user, setUser] = useState<ChatUser | null>(null);

	const chatApi = useMemo(() => new ChatApi(import.meta.env.VITE_API_URL, user), [user]);

	const fetchUser = async (userId: string): Promise<void> => {
		try {
			log.d("Fetching user with ChatApi...");
			const fetchedUser = await chatApi.fetchUser(userId);
			if (fetchedUser) {
				setUser(fetchedUser);
			}
		} catch (error) {
			log.e("Error fetching user:", error);
		}
	};

	const createUser = async (username: string, color: string): Promise<ChatUser | undefined | null> => {
		try {
			log.d("Creating user with ChatApi...");
			const newUser = await chatApi.createUser(username, color);
			if (newUser) {
				setUser(newUser);
			}
			return newUser;
		} catch (error) {
			log.e("Error creating user:", error);
		}
	};

	useEffect(() => {
		if (user) {
			log.i("User state updated:", user);
		}
	}, [user]);

	return { user, fetchUser, createUser, setUser };
};

export default useUserService;

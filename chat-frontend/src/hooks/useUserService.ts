import { useEffect, useState } from "react";
import { ChatUser } from "../types";

interface UserService {
	user: ChatUser | null;
	fetchUser: (userId: string) => Promise<void>;
	createUser: (username: string, color: string) => Promise<ChatUser | undefined>;
}

const useUserService = (): UserService => {
	const API = `${import.meta.env.VITE_API_URL}/${import.meta.env.VITE_API_USER_ENDPOINT}`;
	const [user, setUser] = useState<ChatUser | null>(null);

	const fetchUser = async (userId: string): Promise<void> => {
		try {
			console.debug("Environment:", import.meta.env, import.meta.env.DEV);
			console.log(`Fetching user from ${API}`);

			const response = await fetch(`${API}/${userId}`);
			if (!response.ok) {
				throw new Error("Network response was not ok");
			}

			const data = await response.json();
			setUser(data);
		} catch (error) {
			console.error("Error fetching user:", error);
			throw new Error("Error fetching user");
		}
	};

	const createUser = async (username: string, color: string): Promise<ChatUser | undefined> => {
		if (!username || !color) return;

		const newUser = { username, color };

		try {
			const response = await fetch(API, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(newUser),
			});

			if (!response.ok) {
				throw new Error("Network response was not ok");
			}

			const createdUser = await response.json();
			console.debug("User created:", createdUser);
			setUser(createdUser);
			return createdUser;
		} catch (error) {
			console.error("Error creating user:", error);
		}
	};

	useEffect(() => {
		if (user) {
			console.log("User:", user);
		}
	}, [user]);

	return { user, fetchUser, createUser };
};

export default useUserService;

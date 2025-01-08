import { useEffect, useState } from "react";
import { ChatUser } from "../types";

export default function useUserService() {

    const API = `${import.meta.env.VITE_API_URL}/${import.meta.env.VITE_API_USER_ENDPOINT}`;
    const [user, setUser] = useState<ChatUser>(null!);


    const fetchUser = async (userId: string) => {
        try {
            console.debug('Environment:', import.meta.env, import.meta.env.DEV);
            console.log(`Fetching user from ${API}`);
            const response = await fetch(`${API}/${userId}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response;
            })
            const data = await response.json();
            setUser(data);
        } catch (error) {
            console.error('Error fetching user:', error);
            throw new Error('Error fetching user');
        }
    }

    const createUser = async (username: string, color: string): Promise<ChatUser | undefined> => {
        if (!username || !color) return;

        const newUser = {
            username,
            color,
        };

        try {
            return await fetch(API, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newUser),
            })
                .then(async (response) => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }

                    const createdUser = await response.json().then((u) => {
                        console.debug('User created:', u);
                        setUser(u);
                        return u
                    });

                    return createdUser;
                })
                .catch((error) => {
                    console.error('Error sending user:', error);
                });
        } catch (error) {
            console.error('Error sending user:', error);
        }
    }

    useEffect(() => {
        if (user) {
            console.log('User:', user);
        }
    }, [user]);


    return { user, fetchUser, createUser };
}
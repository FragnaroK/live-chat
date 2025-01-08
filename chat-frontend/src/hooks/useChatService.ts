import { useEffect, useState } from "react";
import { ChatMessage, ChatUser } from "../types";
import { isEqual } from "../utils/isEqual"; 

interface ChatServiceOptions {
    disableFetch?: boolean
}

export default function useChatService(user: ChatUser, opt: ChatServiceOptions = {}) {

    const API = `${import.meta.env.VITE_API_URL}/${import.meta.env.VITE_API_MSG_ENDPOINT}`;
    const [messages, setMessages] = useState<ChatMessage[]>([]);

    const fetchMessages = async () => {
        try {
            console.debug('Environment:', import.meta.env, import.meta.env.DEV);
            console.log(`Fetching messages from ${API}`);
            const response = await fetch(API);
            const data = await response.json();
            if (!isEqual(messages, data)) {
                setMessages(data);
            }
        } catch (error) {
            console.error('Error fetching messages:', error);
        }
    };

    const sendMessage = async (message: string) => {
        if (!message || message === '') return;

        const newMessage: Omit<ChatMessage, "_id" | "timestamp"> = {
            user,
            message, 
        };

        try {
            await fetch(API, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newMessage),
            })
                .then((response) => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }

                    // Fetch messages to update the list
                    fetchMessages();
                })
                .catch((error) => {
                    console.error('Error sending message:', error);
                });
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

    useEffect(() => {
       if (opt.disableFetch) return;

       // Fetch messages on component mount
       fetchMessages();
       // Poll for new messages every 2 seconds
       const interval = setInterval(() => {
           fetchMessages();
       }, 5000);

       return () => clearInterval(interval);
    }, [opt.disableFetch]);

    return { messages, sendMessage };

}
import { io, Socket } from "socket.io-client";
import Logger from "node-logger-web";
import AppError from "@Class/Error";
import { getEnv } from "@Lib/utils";
import { ChatMessage, NewChatMessage, ChatUser } from "@Types/common";
import ApiClient from "../api";
import API from "../endpoints";

const log = new Logger("Class<MessageService>", getEnv("LOGGING", import.meta.env.VITE_LOGGING) === "true");

interface IStreamMessagesEvents {
  onMessage: (message: ChatMessage) => void;
}

export default class MessageService {
  constructor(
    private api: ApiClient = new ApiClient(),
    private baseUrl: string = getEnv("API_URL", import.meta.env.VITE_API_URL)
  ) {}

  
  async getAllMessages(user: ChatUser): Promise<ChatMessage[]> {
    if (!user) {
      throw new AppError("MISSING_VALUE", "User not provided", { logger: log });
    }

    try {
      const messages = await this.api.get<ChatMessage[]>(API.MESSAGES.path, user);
      log.d("All messages fetched", messages);
      return messages;
    } catch (error) {
      throw new AppError("API_ERROR", "Could not fetch messages", {
        data: error,
        logger: log,
      });
    }
  }

  
  async sendMessage(message: string, user: ChatUser, onSent: () => void = () => {}): Promise<void> {
    if (!message.trim()) {
      throw new AppError("INVALID_VALUE", "Message is empty", { logger: log });
    }

    if (!user) {
      throw new AppError("MISSING_VALUE", "User not provided", { logger: log });
    }

    const newMessage: NewChatMessage = {
      user,
      message,
    };

    try {
      await this.api.post(API.MESSAGES.path, user, {
        headers: { "x-query-reason": "QUERY" },
        body: JSON.stringify(newMessage),
      });
      onSent();
    } catch (error) {
      throw new AppError("API_ERROR", "Could not send message", {
        data: error,
        logger: log,
      });
    }
  }

  
  streamMessages(user: ChatUser, { onMessage }: IStreamMessagesEvents): Socket {
    try {
      if (!user) {
        throw new AppError("MISSING_VALUE", "User not available", { logger: log });
      }

      // Pass both the userId and token as query parameters for authentication
      const socket = io(`${this.baseUrl}${API.MESSAGES.path}`, {
        query: {
          userId: user.userId,
          token: `Bearer ${user.token}`,
        },
      });

      socket.on("connect", () => {
        log.d("Connected to message stream through socket");
      });

      socket.on("disconnect", () => {
        log.d("Disconnected from message stream socket");
      });

      socket.on("newMessage", (newMessage: ChatMessage) => {
        onMessage(newMessage);
      });

      socket.on("connect_error", (error) => {
        log.e("Socket connection error:", error);
      });

      return socket;
    } catch (error) {
      throw new AppError("API_ERROR", "Could not connect to socket", {
        data: error,
        logger: log,
      });
    }
  }

  
  disconnectStream(socket?: Socket): void {
    if (socket && socket.connected) {
      socket.disconnect();
      log.d("Manually disconnected from message stream");
    }
  }
}
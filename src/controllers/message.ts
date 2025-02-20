import ChatMessage from '@Model/message';
import type { IChatMessageRequest } from '@Interface/request';
import { Namespace } from 'socket.io';
import { ApplicationError, MissingValues } from '@Class/error';
import { AsyncControllerFunction } from '@Interface/controller';
import ChatUtil from '@Class/chatUtil';
/**
 * Fetches messages from the database, limited by the maxMessages parameter.
 */
const getAllMessages = (maxMessages: number): AsyncControllerFunction<IChatMessageRequest> =>
    async function getAllMessagesController(req, res) {
        try {
            const messages = await ChatMessage.find();
            const sortedMessages = messages.sort((m1, m2) => new Date(m2.timestamp).getTime() - new Date(m1.timestamp).getTime())
            return res.ok(sortedMessages);
        } catch (error) {
            return res.error(new ApplicationError());
        }
    };

/**
 * Creates a new ChatMessage instance and saves it to the database.
 */
const postMessage = (socketNamespace: Namespace, maxMessageLength: number): AsyncControllerFunction<IChatMessageRequest> =>
    async function postMessageController(req, res) {
        try {
            const { user, message } = req.body;

            if (!user || !message) return res.error(new MissingValues('User or message missing!'));

            const chatMessage = await ChatUtil.message.create(user, message, maxMessageLength);

            // Emit the new message to all connected clients
            // Avoids having to retrieve all messages from db
            socketNamespace.emit('newMessage', chatMessage);

            return res.ok(chatMessage, undefined, 201);
        } catch (error: any) {
            return res.error(new ApplicationError(`Internal Server Error: ${error}`));
        }
    };

export default {
    getAllMessages,
    postMessage,
};

import ChatMessage from '@Model/message';
import type { IChatMessageRequest } from '@Interface/request';
import { Namespace } from 'socket.io';
import { AsyncControllerFunction } from '@Interface/controller';
import ChatUtil from '@Class/chatUtil';
import { Values } from '@Server/constants/const';
import AppError from '@Server/classes/error';

/**
 * Fetches messages from the database, limited by the maxMessages parameter.
 */
const getAllMessages = (maxMessages: number): AsyncControllerFunction<IChatMessageRequest> =>
    async function getAllMessagesController(req, res) {
        try {
            const messages = await ChatMessage.find();
            const sortedMessages = messages.sort((m1, m2) => Number(m2.timestamp) - Number(m1.timestamp))
            return res.ok('OK', sortedMessages);
        } catch (error) {
            return res.error(
                new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not get messages')
            );
        }
    };

/**
 * Creates a new ChatMessage instance and saves it to the database.
 */
const postMessage = (socketNamespace: Namespace, maxMessageLength: number): AsyncControllerFunction<IChatMessageRequest> =>
    async function postMessageController(req, res) {
        try {
            const { user, message } = req.body;

            if (!user || !message) return res.error(
                new AppError('MISSING_VALUE', 'BAD_REQUEST', 'User or message missing!')
            );

            const chatMessage = await ChatUtil.message.create(user, message, maxMessageLength);

            // Emit the new message to all connected clients
            // Avoids having to retrieve all messages from db
            socketNamespace.emit('newMessage', chatMessage);

            return res.ok('CREATED', chatMessage);
        } catch (error: any) {
            return res.error(
                new AppError('APP_ERROR', 'INTERNAL_ERROR', `${error}`)
            );
        }
    };

export default {
    getAllMessages,
    postMessage,
};

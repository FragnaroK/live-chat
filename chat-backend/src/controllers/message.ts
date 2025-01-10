import ChatMessage, { MessageModelUtils } from '@Models/message';
import type { ChatMessageRequest } from '@Types';
import { Server as SocketIOServer } from 'socket.io';
import { errorResponse } from '../utils/responseHelpers';
/**
 * Fetches messages from the database, limited by the maxMessages parameter.
 */
const getAllMessages = (maxMessages: number) =>
    async function getAllMessagesController(req: ChatMessageRequest, res: any) {
        try {
            const messages = await ChatMessage.find().limit(maxMessages);
            res.status(200).json(messages);
        } catch (error) {
            errorResponse(res, 500, 'Internal Server Error');
        }
    };

/**
 * Creates a new ChatMessage instance and saves it to the database.
 */
const postMessage = (io: SocketIOServer, maxUsernameLength: number, maxMessageLength: number) =>
    async function postMessageController(req: ChatMessageRequest, res: any) {
        try {
            const { user, message } = req.body;

            const validationError = MessageModelUtils.validateMessage(maxUsernameLength, maxMessageLength, user, message);

            if (validationError) {
                return errorResponse(res, 400, validationError);
            }

            const chatMessage = await MessageModelUtils.create(user, message);

            // Emit the new message to all connected clients
            // Avoids having to retrieve all messages from db
            io.emit('newMessage', chatMessage);

            res.status(201).json(chatMessage);
        } catch (error: any) {
            errorResponse(res, 500, `Internal Server Error: ${error}`);
        }
    };

export default {
    getAllMessages,
    postMessage,
};

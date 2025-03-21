import ChatMessage from '@Model/message';
import { WrappedAsyncControllerFunction } from '@Interface/controller';
import ChatUtil from '@Class/chatUtil';
import AppError from '@Server/classes/error';
import { ChatMessageRequestData } from '@Server/interfaces/request';
import DefaultConfig from '@Server/config';

const log = DefaultConfig.Logger.CHAT_SERVER;

/**
 * Fetches messages from the database, limited by the maxMessages parameter (to be implemented).
 */
const getAllMessages: WrappedAsyncControllerFunction = ({ maxMessages = DefaultConfig.Limiter.maxMessages }) =>
    async function getAllMessagesController(req, res) {
        try {
            const messages = await ChatMessage.find().lean().sort({ timestamp: -1 }).limit(maxMessages);

            log?.d('Messages fetched from mongodb', JSON.stringify(messages).slice(0, 50));

            // const sortedMessages = messages.map((m) => m.toObject());

            // log?.d('Messages sorted and converted to objects:', JSON.stringify(sortedMessages).slice(0, 50));
            // log?.d("Messages length: ", sortedMessages.length);

            return res.ok('OK', messages);
        } catch (error) {
            return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not get messages', { data: error }));
        }
    };

/**
 * Creates a new ChatMessage instance and saves it to the database.
 */
const postMessage: WrappedAsyncControllerFunction<any, ChatMessageRequestData> = ({ socket, maxMessageLength }) =>
    async function postMessageController(req, res) {
        try {
            if (!socket) throw new Error('socket is undefined');

            const { user, message } = req.body;

            if (!user || !message)
                return res.error(new AppError('MISSING_VALUE', 'BAD_REQUEST', 'User or message missing!'));

            const chatMessage = await ChatUtil.message.create(user, message, maxMessageLength);

            // Emit the new message to all connected clients
            // Avoids having to retrieve all messages from db
            socket.emit('newMessage', chatMessage);

            return res.ok('CREATED', chatMessage);
        } catch (error: any) {
            return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', `${error}`));
        }
    };

export default {
    getAllMessages,
    postMessage,
};

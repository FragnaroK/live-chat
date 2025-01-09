import type { ChatUserRequest, ChatUserSchema } from '@Types';
import ChatUser, { UserModelUtils } from '@Models/user';
import { errorResponse } from '@Utils/responseHelpers';

const getAllUsers = async (req: unknown, res: any) => {
    try {
        const users = await ChatUser.find();
        res.status(200).json(users);
    } catch (error) {
        errorResponse(res, 500, 'Internal Server Error');
    }
};

const getUser = async (req: any, res: any) => {
    try {
        const { userId } = req.params as ChatUserSchema;
        const user = await ChatUser.findOne({ userId });

        if (!user) {
            return errorResponse(res, 404, 'User not found');
        }

        res.status(200).json(user);
    } catch (error) {
        errorResponse(res, 500, 'Internal Server Error');
    }
};

const createUser = async (req: ChatUserRequest, res: any) => {
    try {
        const { username, color } = req.body;

        if (!username || !color) {
            return errorResponse(res, 400, 'Username and color are required');
        }

        const chatUser = await UserModelUtils.createUserObject(username, color);
        await chatUser.save();

        res.status(201).json(chatUser);
    } catch (error) {
        errorResponse(res, 500, 'Internal Server Error');
    }
};

export default {
    getAllUsers,
    getUser,
    createUser,
};

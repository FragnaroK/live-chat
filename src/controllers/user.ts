import ChatUtil from '@Class/chatUtil';
import { AsyncControllerFunction } from '@Interface/controller';
import type { IChatUserRequest } from '@Interface/request';
import type { ChatUserSchema } from '@Interface/schemas';
import ChatUser from '@Model/user';
import AppError from '@Server/classes/error';

const getAllUsers: AsyncControllerFunction = async (req, res) => {
    try {
        const users = await ChatUser.find();
        return res.ok('OK', users);
    } catch (error) {
        return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not get users'));
    }
};

const getUser: AsyncControllerFunction<ChatUserSchema> = async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await ChatUser.findOne({ userId });

        if (!user) {
            return res.error(new AppError('NOT_FOUND', 'NOT_FOUND', 'User not found'));
        }

        return res.ok('OK', user);
    } catch (error) {
        return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not get user'));
    }
};

const createUser: (maxUsernameLength: number) => AsyncControllerFunction<IChatUserRequest> = (maxUsernameLength) => async (req, res) => {
    try {
        const { username } = req.body;

        if (!username) {
            return res.error(new AppError('MISSING_VALUE', 'BAD_REQUEST', 'Username is required'));
        }

        if (!ChatUtil.user.isValidUsername(username, maxUsernameLength)) {
            return res.error(new AppError('INVALID_VALUE', 'BAD_REQUEST', `Invalid username. Must be alphanumeric and no longer than ${maxUsernameLength} characters.`));
        }

        const chatUser = await ChatUtil.user.create(username);

        return res.ok('CREATED', chatUser);
    } catch (error) {
        return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not create user'));
    }
};

export default {
    getAllUsers,
    getUser,
    createUser,
};

import ChatUtil from '@Class/chatUtil';
import { ApplicationError, InvalidUserName, MissingValues, NotFoundError } from '@Class/error';
import { AsyncControllerFunction } from '@Interface/controller';
import type { IChatUserRequest } from '@Interface/request';
import type { ChatUserSchema } from '@Interface/schemas';
import ChatUser from '@Model/user';

const getAllUsers: AsyncControllerFunction = async (req, res) => {
    try {
        const users = await ChatUser.find();
        return res.ok(users);
    } catch (error) {
        return res.error(new ApplicationError());
    }
};

const getUser: AsyncControllerFunction<ChatUserSchema> = async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await ChatUser.findOne({ userId });

        if (!user) {
            return res.error(new NotFoundError('User not found'));
        }

        return res.ok(user);
    } catch (error) {
        return res.error(new ApplicationError());
    }
};

const createUser: (maxUsernameLength: number) => AsyncControllerFunction<IChatUserRequest> = (maxUsernameLength) => async (req, res) => {
    try {
        const { username } = req.body;

        if (!username) {
            return res.error(new MissingValues('Username is required'));
        }

        if (!ChatUtil.user.isValidUsername(username, maxUsernameLength)) {
            return res.error(new InvalidUserName(`Invalid username. Must be alphanumeric and no longer than ${maxUsernameLength} characters.`));
        }

        const chatUser = await ChatUtil.user.create(username);

        return res.ok(chatUser, undefined, 201);
    } catch (error) {
        return res.error(new ApplicationError());
    }
};

export default {
    getAllUsers,
    getUser,
    createUser,
};

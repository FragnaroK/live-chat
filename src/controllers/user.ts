import ChatUtil from '@Class/chatUtil';
import { AsyncControllerFunction, WrappedAsyncControllerFunction } from '@Interface/controller';
import type { ChatUserSchema } from '@Interface/schemas';
import ChatUser from '@Model/user';
import AppError from '@Server/classes/error';
import JWT from '@Server/classes/jwt';

// const getAllUsers: AsyncControllerFunction = async (req, res) => {
//     try {
//         const users = await ChatUser.find();
//         return res.ok('OK', users);
//     } catch (error) {
//         return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not get users'));
//     }
// };

const checkUsername: WrappedAsyncControllerFunction<{ username: string }> =
    ({ maxUsernameLength }) =>
    async (req, res) => {
        try {
            const { username } = req.params;
            const exists = await ChatUtil.user.itExists(username);

            if (!ChatUtil.user.isValidUsername(username, maxUsernameLength)) {
                return res.error(
                    new AppError(
                        'INVALID_VALUE',
                        'BAD_REQUEST',
                        `Invalid username. Must be alphanumeric and no longer than ${maxUsernameLength} characters.`,
                    ),
                );
            }

            return res.ok('OK', { exists: exists ? true : false });
        } catch (error) {
            return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not get user'));
        }
    };

const loginUser: AsyncControllerFunction<unknown, Partial<ChatUserSchema>> = async (req, res) => {
    try {
        const { userId, username, password } = req.body;
        const user = await ChatUser.findOne({ userId, username });

        if (!user) {
            return res.error(new AppError('NOT_FOUND', 'NOT_FOUND', 'User not found'));
        }

        if (user.password !== password) {
            return res.error(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Wrong password'));
        }

        const token = JWT.getToken({
            userId,
            username,
        });

        return res.ok('OK', {
            userId,
            token,
            username: user.username,
            color: user.color,
        });
    } catch (error) {
        return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not get user'));
    }
};

const createUser: WrappedAsyncControllerFunction<any, ChatUserSchema, Omit<ChatUserSchema, 'password'>> =
    ({ maxUsernameLength }) =>
    async (req, res) => {
        try {
            const { username, password } = req.body;

            if (!username || !password) {
                return res.error(new AppError('MISSING_VALUE', 'BAD_REQUEST', 'Username and password are required'));
            }

            if (!ChatUtil.user.isValidUsername(username, maxUsernameLength)) {
                return res.error(
                    new AppError(
                        'INVALID_VALUE',
                        'BAD_REQUEST',
                        `Invalid username. Must be alphanumeric and no longer than ${maxUsernameLength} characters.`,
                    ),
                );
            }

            const isUsernameExistent = await ChatUtil.user.itExists(username);

            if (isUsernameExistent) {
                return res.error(new AppError('INVALID_VALUE', 'BAD_REQUEST', 'Invalid username. Username is not unique.'));
            }

            const chatUser = await ChatUtil.user.create(username, password);

            return res.ok('CREATED', chatUser);
        } catch (error) {
            return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not create user'));
        }
    };

export default {
    loginUser,
    createUser,
    checkUsername,
};

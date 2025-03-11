import ChatUtil from '@Class/chatUtil';
import { AsyncControllerFunction, WrappedAsyncControllerFunction } from '@Interface/controller';
import type { ChatUserSchema, CleanChatUserSchema } from '@Interface/schemas';
import ChatUser from '@Model/user';
import AppError from '@Server/classes/error';
import JWT from '@Server/classes/jwt';
import { ChatUserRequestData } from '@Server/interfaces/request';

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

            return res.ok<{ exists: boolean }>('OK', { exists: exists ? true : false });
        } catch (error) {
            return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not get user'));
        }
    };

const loginUser: AsyncControllerFunction<unknown, ChatUserRequestData> = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.error(new AppError('MISSING_VALUE', 'BAD_REQUEST', 'Username or password missing'))
        }

        const user = await ChatUser.findOne({ username }, {}, { lean: true }).lean();

        if (!user) {
            return res.error(new AppError('NOT_FOUND', 'NOT_FOUND', 'User not found'));
        }

        if (user.password !== password) {
            return res.error(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Wrong password'));
        }

        const userWithToken = JWT.getToken(user);

        const cleanUser = ChatUtil.user.cleanUser(userWithToken);

        return res.ok<CleanChatUserSchema>('OK', cleanUser);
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

            return res.ok<CleanChatUserSchema>('CREATED', chatUser);
        } catch (error) {
            return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not create user'));
        }
    };

export default {
    loginUser,
    createUser,
    checkUsername,
};

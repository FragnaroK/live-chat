import ChatUtil from '@Class/chatUtil';
import { AsyncControllerFunction, ControllerFunction, WrappedAsyncControllerFunction } from '@Interface/controller';
import type { ChatUserSchema, CleanChatUserSchema } from '@Interface/schemas';
import ChatUser from '@Model/user';
import AppError from '@Server/classes/error';
import JWT from '@Server/classes/jwt';
import DefaultConfig from '@Server/config';
import { ChatUserRequestData } from '@Server/interfaces/request';

// const getAllUsers: AsyncControllerFunction = async (req, res) => {
//     try {
//         const users = await ChatUser.find();
//         return res.ok('OK', users);
//     } catch (error) {
//         return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not get users'));
//     }
// };

const checkUsername: WrappedAsyncControllerFunction<any, any, any, { username: string }> =
    ({ maxUsernameLength }) =>
    async (req, res) => {
        try {
            const { username } = req.query;

            if (!ChatUtil.user.isValidUsername(username, maxUsernameLength)) {
                return res.error(
                    new AppError(
                        'INVALID_VALUE',
                        'BAD_REQUEST',
                        `Invalid username. Must be alphanumeric and no longer than ${maxUsernameLength} characters.`,
                    ),
                );
            }

            const exists = await ChatUtil.user.itExists(username);

            return res.ok<{ exists: boolean }>('OK', { exists: exists ? true : false });
        } catch (error) {
            return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not get username', { data: error }));
        }
    };

const loginUser: AsyncControllerFunction<unknown, ChatUserRequestData> = async (req, res) => {
    try {
        const { username, password, userId } = req.body;
        const token = req.headers.authorization;

        if (!password && !token) {
            return res.error(new AppError('MISSING_VALUE', 'BAD_REQUEST', 'Password or token missing'));
        }

        if (!password && token && !userId) {
            return res.error(new AppError('NOT_AUTHORIZED', 'BAD_REQUEST', 'Token found but user is missing'));
        }

        const dbQuery: Partial<ChatUserSchema> = username ? { username } : { userId };
        const user = await ChatUser.findOne(dbQuery, {}, { lean: true }).lean();

        if (!user) {
            return res.error(new AppError('NOT_FOUND', 'NOT_FOUND', 'User not found'));
        }

        if (!password && token) {
            const tokenPayload = JWT.verify(token);

            if (tokenPayload === 'EXPIRED') {
                return res.error(new AppError('NOT_AUTHORIZED', 'EXPIRED_TOKEN', 'Auth token has expired'));
            }

            if (!tokenPayload || tokenPayload === 'ERROR') {
                return res.error(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Missing or invalid auth token'));
            }

            // Validate that the token belongs to the user
            if (!ChatUtil.user.isTokenOwner(user, tokenPayload)) {
                return res.error(
                    new AppError(
                        'NOT_AUTHORIZED',
                        'UNAUTHORIZED',
                        'This is not your token, this request has been reported.',
                    ),
                );
            }

            const cleanUser = ChatUtil.user.cleanUser({
                ...user,
                token,
            });

            return res.ok<CleanChatUserSchema>('OK', cleanUser);
        }

        if (user.password !== password) {
            return res.error(new AppError('NOT_AUTHORIZED', 'UNAUTHORIZED', 'Wrong password'));
        }

        const userWithToken = JWT.create(user);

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
                DefaultConfig.Logger.CHAT_SERVER?.e('Username is invalid, responding with error');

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
                DefaultConfig.Logger.CHAT_SERVER?.e(isUsernameExistent, 'Username already exists, responding with error');
                return res.error(new AppError('INVALID_VALUE', 'BAD_REQUEST', 'Invalid username. Username is not unique.'));
            }

            const chatUser = await ChatUtil.user.create(username, password);

            return res.ok<CleanChatUserSchema>('CREATED', chatUser);
        } catch (error) {
            DefaultConfig.Logger.CHAT_SERVER?.e(error, 'Could not create user');
            return res.error(new AppError('APP_ERROR', 'INTERNAL_ERROR', 'Could not create user', { data: error }));
        }
    };

export default {
    loginUser,
    createUser,
    checkUsername,
};

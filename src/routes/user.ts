import { Router } from 'express';
import type { IServerConfig } from '@Interface/config';
import asyncHandler from '@Util/asyncHandler';
import UserController from '@Controller/user';
import Routes from '@Server/constants/routes';

export default function userRoutes(config: IServerConfig) {
    const router = Router({ mergeParams: true });
    const maxUsernameLength = config.options.limiter.maxUsernameLength

    router.route('/');

    router.get(Routes.ROOT.USERS.USER_EXIST.basename, asyncHandler(UserController.checkUsername({ maxUsernameLength })));
    router.post(Routes.ROOT.USERS.SIGNIN.basename, asyncHandler(UserController.createUser({ maxUsernameLength })));
    router.post(Routes.ROOT.USERS.LOGIN.basename, asyncHandler(UserController.loginUser));

    return router;
}

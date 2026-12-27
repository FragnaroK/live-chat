import { Router } from 'express';
import type { IServerConfig } from '@Interface/config';
import asyncHandler from '@Util/asyncHandler';
import UserController from '@Controller/user';
import { API } from '@Server/constants';

export default function userRoutes(config: IServerConfig) {
    const router = Router({ mergeParams: true });
    const maxUsernameLength = config.options.limiter.maxUsernameLength;

    router.route('/');

    router.get(API.ROOT.USERS.USER_EXIST.basename, asyncHandler(UserController.checkUsername({ maxUsernameLength })));
    router.post(API.ROOT.USERS.SIGNUP.basename, asyncHandler(UserController.createUser({ maxUsernameLength })));
    router.post(API.ROOT.USERS.LOGIN.basename, asyncHandler(UserController.loginUser));

    return router;
}

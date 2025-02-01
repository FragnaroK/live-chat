import { Router } from 'express';
import type { ServerConfig } from '@/interfaces/config';
import asyncHandler from '@Util/asyncHandler';
import UserController from '@Controller/user';

export default function userRoutes(config: ServerConfig) {
    const router = Router({ mergeParams: true });

    router
        .route('/')
        .get(asyncHandler(UserController.getAllUsers))
        .post(asyncHandler(UserController.createUser(config.options.limiter.maxUsernameLength)));

    router.get('/:userId', asyncHandler(UserController.getUser));

    return router;
}

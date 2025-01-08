import { Router } from 'express';
import type { ServerConfig } from '@Types';
import asyncHandler from '@Utils/asyncHandler';
import UserController from '@Controllers/user';

export default function userRoutes(config: ServerConfig) {
  const router = Router({ mergeParams: true });

  // eslint-disable-next-line prettier/prettier
  router.route('/').get(asyncHandler(UserController.getAllUsers)).post(asyncHandler(UserController.createUser));

  router.get('/:userId', asyncHandler(UserController.getUser));

  return router;
}

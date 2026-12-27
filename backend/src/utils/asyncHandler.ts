import { AsyncControllerFunction } from '@Interface/controller';

const asyncHandler = (fn: AsyncControllerFunction) => {
    return ((req, res, next) => {
        fn(req, res, next).catch(next);
    }) as AsyncControllerFunction;
};

export default asyncHandler;

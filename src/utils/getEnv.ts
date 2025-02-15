import AppError, { ErrorCode } from "@App/classes/Error";
import Const from "@Const";

export default function getEnv(name: string, value: string | undefined | null): string {
    if (!value || value.trim() === "")
        throw new AppError(ErrorCode.ENV_NOT_FOUND, `\`${name}\` environment variable not found`, {
            logger: Const.logger,
        });
    return value;
}

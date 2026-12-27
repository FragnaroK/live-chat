import AppError from "@Class/Error";
import { Const } from "@Lib/constants";

export default function getEnv(name: string, value: string | undefined | null): string {
	if (!value || value.trim() === "")
		throw new AppError("ENV_NOT_FOUND", `\`${name}\` environment variable not found`, {
			logger: Const.logger,
		});
	return value;
}

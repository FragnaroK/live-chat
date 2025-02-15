import { useContext } from "react";
import { UserContext } from "@Context/UserProvider";
import AppError, { ErrorCode } from "@App/classes/Error";
import Const from "@Const";

export default function useUserProvider() {
	const context = useContext(UserContext);
	if (!context) {
		throw new AppError(ErrorCode.CONTEXT_MISSING, "useUserProvider must be used within a UserProvider", {
			logger: Const.logger,
		});
	}
	return context;
}

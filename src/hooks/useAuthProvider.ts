import { useContext } from "react";
import { AuthContext } from "@Context/AuthProvider";
import AppError, { ErrorCode } from "@Class/Error";
import Const from "@Const";

export default function useAuthProvider() {
	const context = useContext(AuthContext);
	if (!context) {
		throw new AppError(ErrorCode.CONTEXT_MISSING, "useAuthProvider must be used within a AuthProvider", {
			logger: Const.logger,
		});
	}
	return context;
}

import { useContext } from "react";
import { AuthContext, eventStateMap } from "@Provider/AuthProvider";
import AppError from "@Class/Error";
import { Const } from '@Lib/constants';

export { eventStateMap}

export default function useAuthProvider() {
	const context = useContext(AuthContext);
	if (!context) {
		throw new AppError("CONTEXT_MISSING", "useAuthProvider must be used within a AuthProvider", {
			logger: Const.logger,
		});
	}
	return context;
}

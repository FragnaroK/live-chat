import { useContext } from "react";
import { SettingsContext } from "@Context/SettingsProvider";
import AppError, { ErrorCode } from "@App/classes/Error";
import Const from "@Const";

export default function useSettingsProvider() {
	const context = useContext(SettingsContext);
	if (!context) {
		throw new AppError(ErrorCode.CONTEXT_MISSING, "useSettingsProvider must be used within a SettingsProvider", {
			logger: Const.logger,
		});
	}
	return context;
}

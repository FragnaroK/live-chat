import ChatHistory from "@Chat/History";
import useUserProvider from "@Hook/useUserProvider";
import ChatInput from "@Chat/Input";
import { Toaster } from "react-hot-toast";
import toastConfig from "@Const/toast";
import SignInDialog from "@Component/fallbacks/SignInDialog";
import { UserActionType } from "@Const/user";
import { Loader } from "@Component/common/Loader";
import Strings from "@Const/strings";
import AppError, { ErrorCode } from "@Class/Error";
import Const from "@Const/const";

const ChatRoom = () => {
	const { user, isChecking, state, createUser } = useUserProvider();

	if (!state.currentState || state.currentState === UserActionType.CHECKING_EXISTENCE) {
		return <Loader warning={Strings.Warnings.SERVER_DELAY} />
	}

	if ([UserActionType.USER_NOT_FOUND, UserActionType.USER_CREATION_PENDING].includes(state.currentState) && !user) {
		return <SignInDialog createUser={createUser} isChecking={isChecking} state={state.currentState} />
	}

	if ([UserActionType.USER_FOUND, UserActionType.USER_CREATION_SUCCESS].includes(state.currentState) && user) {
		return (
			<main className="size-full">
				<ChatHistory user={user} />
				<ChatInput user={user} />
				<Toaster toastOptions={toastConfig.options} containerStyle={toastConfig.containerStyle} />
			</main>
		)
	}

	throw new AppError(
		ErrorCode.APP_ERROR,
		"Unexpected UI state: The application is in an inconsistent state. This may be due to an unhandled user state transition or an unexpected response from the server.",
		{
			logger: Const.logger,
			data: state
		}
	)
};

export default ChatRoom;

import ChatHistory from "@Chat/History";
import ChatInput from "@Chat/Input";
import { Toaster } from "react-hot-toast";
import toastConfig from "@Const/toast";
import SignInDialog from "@App/components/fallback/SignInDialog";
import { AuthEvent } from "@Const/user";
import { Loader } from "@Component/common/Loader";
import Strings from "@Const/strings";
import AppError, { ErrorCode } from "@Class/Error";
import Const from "@Const/const";
import useUserStore from '@Hook/useUserStore';
import useAuthProvider from "@Hook/useAuthProvider";
import Settings from "@Component/modal/settings/Settings";
import Help from "@Component/modal/Help";


const ChatRoom = () => {
	const { user } = useUserStore();
	const { state, createUser } = useAuthProvider();

	if (!state.currentState || state.currentState === AuthEvent.CHECKING_EXISTENCE) {
		return <Loader warning={Strings.Warnings.SERVER_DELAY} label={Strings.AuthStateLabel.CHECKING_EXISTENCE} />
	}

	if ([AuthEvent.USER_NOT_FOUND, AuthEvent.USER_CREATION_PENDING, AuthEvent.USER_UNAUTHORIZED, AuthEvent.USER_TOKEN_EXPIRED].includes(state.currentState)) {
		return <SignInDialog createUser={createUser} isChecking={state.isChecking} state={state.currentState} />
	}

	if ([AuthEvent.USER_FOUND, AuthEvent.USER_CREATION_SUCCESS, AuthEvent.USER_LOGGED_IN].includes(state.currentState) && user) {
		return (
			<>
				<Settings user={user} />
				<Help user={user} />
				<main className="size-full overflow-hidden">
					<ChatHistory user={user} />
					<ChatInput user={user} />
					<Toaster toastOptions={toastConfig.options} containerStyle={toastConfig.containerStyle} />
				</main>
			</>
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

import { Toaster } from "react-hot-toast";
import { Strings, toastConfig } from "@Lib/constants";
import useAuthProvider, { eventStateMap } from "@Hook/useAuthProvider";
import useUserStore from '@Store/user';
import AppError from "@Class/Error";
import { Loader } from "@Component/common";
import { ChatHistory, ChatInput } from "@Component/features/chat";
import { HelpDialog, Settings } from "@App/components/modals";
import { Auth } from "@Component/auth";
import Logger from "node-logger-web";

const logger = new Logger("Component<ChatRoom>", import.meta.env.VITE_LOGGING === "true");

const ChatRoom = () => {
	const { user } = useUserStore();
	const { state, signUp, logIn } = useAuthProvider();

	if (!state.currentState || eventStateMap.isChecking.includes(state.currentState)) {
		return <Loader warning={Strings.Warnings.SERVER_DELAY} label={Strings.AuthStateLabel.CHECKING_EXISTENCE} />
	}

	if (eventStateMap.isNotAuth.includes(state.currentState) || eventStateMap.isPending.includes(state.currentState)) {
		return <Auth logIn={logIn} signUp={signUp} isChecking={state.isPending} state={state.currentState} />
	}

	if (eventStateMap.isAuth.includes(state.currentState) && user) {
		return (
			<>
				<Settings user={user} />
				<HelpDialog user={user} />
				<main className="size-full overflow-hidden">
					<ChatHistory user={user} />
					<ChatInput user={user} />
					<Toaster toastOptions={toastConfig.options} containerStyle={toastConfig.containerStyle} />
				</main>
			</>
		)
	}

	throw new AppError(
		'APP_ERROR',
		"Unexpected UI state: The application is in an inconsistent state. This may be due to an unhandled user state transition or an unexpected response from the server.",
		{
			logger,
			data: state
		}
	)
};

export default ChatRoom;

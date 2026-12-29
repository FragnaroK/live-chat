 
import { Strings} from "@Lib/constants";
import useAuthProvider, { eventStateMap as authStateMap } from "@Hook/useAuthProvider";
import useUserStore from '@Store/user';
import AppError from "@Class/Error";
import { Loader } from "@Component/common";
import { ChatHistory, ChatInput } from "@Component/features/chat";
import { HelpDialog, Settings } from "@App/components/modals";
import { Auth } from "@Component/auth";
import Logger from "node-logger-web";
import { ExtendedCSSProperties } from "@App/types/common";

const logger = new Logger("Component<ChatRoom>", import.meta.env.VITE_LOGGING === "true");

const ChatRoom = () => {
	const { user } = useUserStore();
	const { state, signUp, logIn } = useAuthProvider();

	if (!state.currentState || authStateMap.isChecking.includes(state.currentState)) {
		return <Loader warning={Strings.Warnings.SERVER_DELAY} label="Checking user" />
	}

	if (authStateMap.isNotAuth.includes(state.currentState) || authStateMap.isPending.includes(state.currentState)) {
		return <Auth logIn={logIn} signUp={signUp} isPending={state.isPending} state={state.currentState} />
	}

	if (authStateMap.isAuth.includes(state.currentState) && user) {
		return (
			<>
				<Settings user={user} />
				<HelpDialog user={user} />
				<main className="size-full overflow-hidden" style={{ '--user-color': user.color } as ExtendedCSSProperties}>
					<ChatHistory user={user} />
					<ChatInput user={user} />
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

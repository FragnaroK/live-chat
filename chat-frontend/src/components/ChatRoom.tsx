import ChatHistory from "./ChatHistory";
import useUserProvider from "../hooks/useUserProvider";
import ChatInput from "./ChatInput";
import { Toaster } from "react-hot-toast";
import toastConfig from "../config/toast";
import SignInDialog from "../fallbacks/SignInDialog";
import ChatSkeleton from "../fallbacks/ChatSkeleton";

const ChatRoom = () => {
	const { user, isChecking, newUser } = useUserProvider();

	if (isChecking) {
		return <ChatSkeleton />;
	}

	return user?.userId ? (
		<main className="size-full">
			<ChatHistory user={user} />
			<ChatInput user={user} />
			<Toaster toastOptions={toastConfig.options} containerStyle={toastConfig.containerStyle} />
		</main>
	) : (
		<SignInDialog createUser={newUser} isChecking={isChecking} />
	);
};

export default ChatRoom;

import ChatHistory from './ChatHistory';
import useUserProvider from '../../hooks/useUserProvider';
import ChatInput from './ChatInput';

const ChatRoom = () => {

	const { user } = useUserProvider();


	return (
		<div>
			<h2>Chat Room</h2>
			<ChatHistory user={user}/>
			<ChatInput user={user} />
		</div>
	);
};

export default ChatRoom;
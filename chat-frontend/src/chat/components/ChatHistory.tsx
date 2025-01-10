import { FC } from 'react'
import { DefaultProps } from '../../types'
import useChatService from '../../hooks/useChatService'
import ChatBubble from './ChatBubble'


const ChatHistory: FC<DefaultProps> = ({ user }) => {

  const { messages } = useChatService(user)

  return (
    <section className='chat-history w-full'>
      {messages.length === 0 && <p>No messages yet</p>}
      {messages.length > 0 && messages.map((message, i) => (
          <ChatBubble 
          message={message} 
          index={i} 
          total={messages.length}
          key={message._id}
          pos={message.user.userId === user.userId ? 'end' : 'start'}
          />
        ))}
    </section>
  )
}


export default ChatHistory
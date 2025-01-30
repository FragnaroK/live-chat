import { FC } from 'react'
import { DefaultProps } from '../types'
import useChatService from '../hooks/useChatService'
import ChatBubble from './ChatBubble'
import '../styles/ChatHistory.css'

const ChatHistory: FC<DefaultProps> = ({ user }) => {

  const { messages } = useChatService(user)

  return (
    <article className='chat-history'>
      <header>
        {messages.length === 0 && <p>No messages yet</p>}
      </header>
      <main>
      {messages.length > 0 && messages.map((message, i) => (
            <ChatBubble
              message={message}
              index={messages.length - i}
              total={messages.length}
              key={message._id}
              pos={message.user.userId === user.userId ? 'end' : 'start'}
            />
          ))}
      </main>
    </article>
  )
}


export default ChatHistory
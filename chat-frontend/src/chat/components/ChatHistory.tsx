import React, { FC } from 'react'
import { DefaultProps } from '../../types'
import useChatService from '../../hooks/useChatService'
import ChatBubble from './ChatBubble'


const ChatHistory: FC<DefaultProps> = ({ user }) => {

  const { messages } = useChatService(user)

  return (
    <section className='chat-history'>
      {messages.length === 0 && <p>No messages yet</p>}
      <ul>
        {messages.length > 0 && messages.map((message, i) => (
          <ChatBubble 
          message={message} 
          index={i} 
          total={messages.length}
          key={message._id} />
        ))}
      </ul>
    </section>
  )
}


export default ChatHistory
import '../styles/ChatBubble.css'
import { CSSProperties, FC } from 'react'
import { ChatMessage } from '../../types'


interface ChatBubbleProps {
  message: ChatMessage,
  index: number,
  total: number,
  pos: 'start' | 'end'
}

const ChatBubble: FC<ChatBubbleProps> = ({ message: { user, message, timestamp, _id }, index, total, pos = "start" }) => {
  if (!user) {
    // Render a fallback UI or loading state
    return <div>Loading...</div>;
  }

  return (
    <article className='chat-bubble-container w-full' id={_id} style={{ "--user-color": user.color, "--delay": `${(total - index) / total}s` } as CSSProperties & { '--user-color': string }}>
      <div className={`chat chat-${pos} w-8/12`}>
        <div className="chat-header">
          <span>{user.username}</span>
          <time className="text-xs opacity-50 pl-2">{timestamp}</time>
        </div>
        <div className="chat-bubble w-full">
          {/* <div className="chat-bubble-loader">
            <span className="loading loading-dots loading-lg"></span>
          </div> */}
          <span>{message}</span>
        </div>
      </div>
    </article>

  )
}

export default ChatBubble
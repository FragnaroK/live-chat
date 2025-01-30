import '../styles/ChatBubble.css'
import { CSSProperties, FC } from 'react'
import { ChatMessage } from '../types'
import classNames from 'classnames'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import formatDate from '../utils/formatDate'

interface ChatBubbleProps {
  message: ChatMessage,
  index: number,
  total: number,
  pos: 'start' | 'end'
}

const ChatBubble: FC<ChatBubbleProps> = ({ message: { user, message, timestamp, _id }, index, total, pos = "start" }) => {

  if (!user) {
    // Render a fallback UI or loading state
    return <p>Loading...</p>;
  }

  const sideMap = {
    start: 'chat-start',
    end: 'chat-end'
  }

  const remarkPlugins = [remarkGfm]


  return (
    <article className={classNames('chat w-full', sideMap[pos])} id={_id} style={{ "--user-color": user.color, "--delay": `${(total - index) / total}s` } as CSSProperties}>
      <header className="chat-header">
        <span>{user.username}</span>
      </header>
      <main className="chat-bubble">
        {/* <p className='w-fit'>{message}</p> */}
        <section ><Markdown remarkPlugins={remarkPlugins}>{message}</Markdown></section>
        <time className="text-xs">{formatDate(timestamp)}</time>
      </main>
    </article>

  )
}

export default ChatBubble
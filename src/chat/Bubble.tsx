import '@Style/chat/ChatBubble.css'
import { FC } from 'react'
import { ChatMessage, ExtendedCSSProperties } from '@Types/common'
import classNames from 'classnames'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import formatDate from '@Util/formatDate'

interface ChatBubbleProps {
  message: ChatMessage,
  index: number,
  total: number,
  pos: 'start' | 'end',
  hideUser?: boolean
}

const remarkPlugins = [remarkGfm]

const ChatBubble: FC<ChatBubbleProps> = ({ message: { user, message, timestamp, _id }, index, total, pos = "start", hideUser = true }) => {

  if (!user) {
    return <p>Loading...</p>;
  }

  const tms = formatDate(timestamp);
  
  const side = {
    start: 'chat-start',
    end: 'chat-end'
  }

  const cssVars: ExtendedCSSProperties = {
    "--user-color": user.color,
    "--delay": `${(total - index) / (total / 2)}s`
  }

  return (
    <article className={classNames('chat w-full', side[pos])} id={_id} style={cssVars}>
      {!hideUser && (
        <header className="chat-header">
          <span>{user.username}</span>
        </header>
      )}
      <main className="chat-bubble">
        <section >
          <Markdown remarkPlugins={remarkPlugins}>
            {message}
          </Markdown>
        </section>
        <time className="text-xs">{tms.date} - {tms.time}</time>
      </main>
    </article>

  )
}

export default ChatBubble
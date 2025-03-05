import '@Style/chat/ChatBubble.css'
import { FC } from 'react'
import { ChatMessage, ExtendedCSSProperties } from '@Types/common'
import classNames from 'classnames'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import formatDate from '@Util/formatDate'
import MarkdownComponents from '@Component/common/MarkdownComponents'

interface ChatBubbleProps {
  message: ChatMessage,
  pos: 'start' | 'end',
  hideUser?: boolean,
  disableAnimation?: boolean
}

const remarkPlugins = [remarkGfm]

const ChatBubble: FC<ChatBubbleProps> = ({ message: { user, message, timestamp, _id }, disableAnimation = false, pos = "start", hideUser = true }) => {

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
    "--isAnimated": disableAnimation ? '0' : '1'
  }

  return (
    <article className={classNames('chat w-full', side[pos])} id={_id} style={cssVars}>
      {!hideUser && (
        <header className="chat-header">
          <span className='text-sm'>{user.username}</span>
        </header>
      )}
      <main className="chat-bubble bg-base-100">
        <section className='my-1'>
          <Markdown remarkPlugins={remarkPlugins} components={MarkdownComponents}>
            {message}
          </Markdown>
        </section>
        <time className="text-xs">{tms.time}</time>
      </main>
    </article>

  )
}

export default ChatBubble
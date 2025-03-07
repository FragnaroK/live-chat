import '@Style/chat/ChatBubble.css'
import { FC } from 'react'
import { ChatMessage, ExtendedCSSProperties } from '@Types/common'
import classNames from 'classnames'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import formatDate from '@Util/formatDate'
import MarkdownComponents from '@Component/common/MarkdownComponents'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInfoCircle, faUserCircle } from '@fortawesome/free-solid-svg-icons'
import Tooltip from '../components/common/Tooltip';

interface ChatBubbleProps {
  message: ChatMessage,
  pos: 'start' | 'end',
  hideUser?: boolean,
  disableAnimation?: boolean
}

const remarkPlugins = [remarkGfm];

const bubbleSide: Record<ChatBubbleProps["pos"], string> = {
  start: 'chat-start',
  end: 'chat-end'
}

const ChatBubble: FC<ChatBubbleProps> = ({ message: { user, message, timestamp, _id }, disableAnimation = false, pos = "start", hideUser = true }) => {

  if (!user) {
    return <p>Loading...</p>;
  }

  const tms = formatDate(timestamp);

  const cssVars: ExtendedCSSProperties = {
    "--user-color": user.color,
    "--isAnimated": disableAnimation ? '0' : '1'
  }

  return (
    <article className={classNames('chat', bubbleSide[pos])} id={_id} style={cssVars}>
      {!hideUser && (
        <header className="chat-header">
          <span className='text-sm'>{user.username}</span>
        </header>
      )}
      <main className="chat-bubble bg-base-100 lg:min-w-1/4 min-w-1/2">
        <section className="absolute right-2.5 top-2.5 user-peek">
          <Tooltip label={user.username} pos='left' className='tooltip-secondary'>
            <FontAwesomeIcon icon={faUserCircle} className='opacity-50' />
          </Tooltip>
        </section>
        <section className='my-1 pr-5'>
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
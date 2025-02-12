import { FC, useRef, useEffect } from 'react'
import { DefaultProps } from '@Types/common'
import useChatService from '@Hook/useChatService'
import ChatBubble from '@Chat/Bubble'
import '@Style/chat/ChatHistory.css'
import { Loader } from '@Component/common/Loader'
import Strings from '@Const/strings'
import useSettingsProvider from '@Hook/useSettingsProvider'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown } from '@fortawesome/free-solid-svg-icons'
import useScroll from '@Hook/useScroll'
import classNames from 'classnames'

const ChatHistory: FC<DefaultProps> = ({ user }) => {

  const { messages, isServerUp } = useChatService(user);
  const { settings: { disableAutoScroll } } = useSettingsProvider();
  const scrollContainerRef = useRef<HTMLElement | null>(null);
  const { onTop, goToTop } = useScroll(scrollContainerRef)

  useEffect(() => {
    if (!disableAutoScroll.value && !onTop) goToTop(true);
  }, [messages])

  return (
    <article className='chat-history' ref={scrollContainerRef}>
      <main>
        {messages.length === 0 && (
          <Loader
            label={isServerUp ? Strings.ServerConnection.CONNECTED : Strings.ServerConnection.PENDING}
            warning={Strings.Warnings.SERVER_DELAY}
          />
        )}
        {messages.length > 0 && messages.map((message, i) => {
          const prevMessage = i < messages.length - 1 ? messages[i + 1] : false;
          const isSameUser = prevMessage && prevMessage.user.userId === message.user.userId

          return (
            <ChatBubble
              message={message}
              index={messages.length - i}
              total={messages.length}
              key={message._id}
              hideUser={isSameUser}
              pos={message.user.userId === user.userId ? 'end' : 'start'}
            />
          )
        })}
      </main>
      {/* TODO: Implement reset scroll button */}
      <button className={classNames('btn btn-ghost', onTop ? 'opacity-0' : '')} id="btn-scrollreset" disabled={onTop} onClick={() => { goToTop(true) }}>
        <FontAwesomeIcon icon={faArrowDown} bounce />
        {Strings.MessageHistory.BTN_TO_TOP}
      </button>
    </article>
  )
}


export default ChatHistory
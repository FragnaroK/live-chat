import React, { FC, useRef, useEffect } from 'react'
import { DefaultProps } from '@Types/common'
import useChatService from '@Hook/useChatService'
import ChatBubble from '@Chat/Bubble'
import '@Style/chat/ChatHistory.css'
import { Loader } from '@Component/common/Loader'
import Strings from '@Const/strings'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown } from '@fortawesome/free-solid-svg-icons'
import useScroll from '@Hook/useScroll'
import classNames from 'classnames'
import useSettingsStore from '@Hook/useSettingsStore'
import formatDate from '@App/utils/formatDate'
import isNewDay from '@App/utils/isNewDay'
import Button from '@App/components/common/Button'

const ChatHistory: FC<DefaultProps> = ({ user }) => {

  const { messages, isServerUp } = useChatService(user);
  const { settings: { disableAutoScroll } } = useSettingsStore();
  const scrollContainerRef = useRef<HTMLElement | null>(null);
  const { onTop, goToTop } = useScroll(scrollContainerRef)

  useEffect(() => {
    if (!disableAutoScroll.value && !onTop) goToTop();
  }, [messages])

  return (
    <article className='chat-history' >
      <main ref={scrollContainerRef}>
        {messages.length === 0 &&
          <Loader
            label={isServerUp ? Strings.ServerConnection.CONNECTED : Strings.ServerConnection.PENDING}
            warning={Strings.Warnings.SERVER_DELAY}
          />
        }
        {
          messages.length > 0 && messages
            .map((message, i) => {
              const prevMessage = i < messages.length - 1 ? messages[i + 1] : false;
              const isSameUser = prevMessage && prevMessage.user.userId === message.user.userId

              return (
                <React.Fragment key={message._id}>
                  <ChatBubble
                    message={message}
                    hideUser={isSameUser}
                    pos={message.user.userId === user.userId ? 'end' : 'start'}
                  />
                  {
                    isNewDay(message.timestamp, prevMessage ? prevMessage.timestamp : undefined) && (
                      <small className='divider'>{formatDate(message.timestamp).date}</small>
                    )
                  }
                </React.Fragment>
              )
            })
        }
      </main>
      <Button className={classNames('btn-ghost', { 'opacity-0': onTop })} id="btn-scrollreset" disabled={onTop} onClick={() => { goToTop() }}>
        <FontAwesomeIcon icon={faArrowDown} bounce={!onTop} />
        {Strings.MessageHistory.BTN_TO_TOP}
      </Button>
    </article>
  )
}


export default ChatHistory
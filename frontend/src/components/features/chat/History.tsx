import '@Style/components/chat/ChatHistory.css'
import React, { FC, useRef, useLayoutEffect } from 'react'
import { DefaultProps, ExtendedCSSProperties } from '@Types/common'
import { Strings } from '@Lib/constants'
import { formatDate, isNewDay } from '@Lib/utils'
import useSettingsStore from '@Store/settings'
import { useMessageService, useScroll } from '@Hooks'
import { ChatBubble } from '@Component/features/chat'
import { Loader } from '@Component/common'

const ChatHistory: FC<DefaultProps> = ({ user }) => {

  const { messages, isServerUp } = useMessageService(user);
  const { settings: { disableAutoScroll } } = useSettingsStore();
  const scrollContainerRef = useRef<HTMLElement | null>(null);
  const { goToTop } = useScroll(scrollContainerRef)

  useLayoutEffect(() => {
    if (!disableAutoScroll.value) goToTop(250);
  }, [messages]);


  return (
    <article className='chat-history' style={{ "--user-color": user.color } as ExtendedCSSProperties}>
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
              const dateSeparator = isNewDay(message.timestamp, prevMessage ? prevMessage.timestamp : undefined);

              return (
                <React.Fragment key={message._id}>
                  <ChatBubble
                    message={message}
                    hideUser={isSameUser && !dateSeparator}
                    pos={message.user.userId === user.userId ? 'end' : 'start'}
                  />
                  {
                    dateSeparator && (
                      <small className='divider'>{formatDate(message.timestamp).date}</small>
                    )
                  }
                </React.Fragment>
              )
            })
        }
      </main>
      {/* <section className='history-actions top-2.5'>
        <Button
          className={classNames('btn-ghost', { 'opacity-0': onTop })}
          id="btn-scrollreset"
          tooltip={Strings.MessageHistory.BTN_TO_TOP}
          tooltipPos='bottom'
          disabled={onTop}
          onClick={() => { goToTop() }}
        >
          <FontAwesomeIcon icon={faArrowDown} bounce={!onTop} />
        </Button>
      </section> */}
    </article>
  )
}


export default ChatHistory
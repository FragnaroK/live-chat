import { FC, useRef } from 'react'
import { DefaultProps } from '../../types'
import useChatService from '../../hooks/useChatService'


const ChatInput: FC<DefaultProps> = ({ user }) => {

    const { sendMessage } = useChatService(user, { disableFetch: true})
    const inputRef = useRef<HTMLInputElement>(null)

    const onEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            onSend()
        }
    }

    const onSend = () => {
        if (inputRef.current) {
            sendMessage(inputRef.current.value)
            inputRef.current.value = ''
        }
    }

    return (
        <section className='chat-input'>
            <input
                ref={inputRef}
                type='text'
                placeholder='Type your message here...'
                onKeyUp={onEnter}
            />
            <button onClick={onSend}>Send</button>
        </section>
    )
}

export default ChatInput
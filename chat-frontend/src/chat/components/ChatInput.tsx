import { FC, useRef } from 'react'
import { DefaultProps } from '../../types'
import useChatService from '../../hooks/useChatService'
import '../styles/ChatInput.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-regular-svg-icons/faPaperPlane';

const ChatInput: FC<DefaultProps> = ({ user }) => {

    const { sendMessage } = useChatService(user, { disableFetch: true })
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
        <section className='chat-input w-full'>
            <input
                ref={inputRef}
                type='text'
                placeholder='Type your message here...'
                onKeyUp={onEnter}
                className="input input-bordered w-full max-w mx-1.5" />
            <button className="btn btn-circle btn-outline mx-1.5" onClick={onSend}>
                <FontAwesomeIcon icon={faPaperPlane} />
            </button>
        </section>
    )
}

export default ChatInput
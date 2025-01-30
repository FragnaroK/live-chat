import { FC, useRef, useState } from 'react'
import { DefaultProps } from '../types'
import useChatService from '../hooks/useChatService'
import '../styles/ChatInput.css';
import Logger from 'node-logger-web';
import classNames from 'classnames';
import toast from 'react-hot-toast';

const ChatInput: FC<DefaultProps> = ({ user }) => {

    const { sendMessage } = useChatService(user, { disableFetch: true })
    const [isShiftPressed, setIsShiftPressed] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const inputRef = useRef<HTMLTextAreaElement>(null)
    const log = new Logger('Component<ChatInput>', import.meta.env.DEV)

    const onKeyUp = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        log.d('Key up: ', e.key, isShiftPressed);
        switch (e.key) {
            case 'Enter':
                if (!isShiftPressed) onSend()
                return;
            case 'Shift':
                setIsShiftPressed(false)
                return;
            default:
                return;
        }
    }

    const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        log.d('Key down: ', e.key);
        if (e.key !== 'Shift') return;
        setIsShiftPressed(true)
    }

    const onSend = () => {
        if (!inputRef.current) return;
        if (inputRef.current.value.trim() === '') {
            inputRef.current.value = '';
            return toast.error('Please, write a message.');
        };

        setIsLoading(true)
        sendMessage(inputRef.current.value, () => { setTimeout(() => { setIsLoading(false) }, 500) })
        inputRef.current.value = '';
    }

    return (
        <section className='chat-input w-full'>
            <textarea
                ref={inputRef}
                className="textarea w-full max-w mx-1.5"
                placeholder="Type your message here..."
                onKeyUp={onKeyUp} onKeyDown={onKeyDown} />
            <button className="btn btn-secondary mx-1.5 h-full" onClick={onSend}>
                <div className={classNames(isLoading ? "pending" : "")}>
                    <span className="fa-regular fa-paper-plane" />
                    <span className="loading loading-spinner loading-sm" />
                </div>
            </button>
        </section>
    )
}

export default ChatInput
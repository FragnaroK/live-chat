import { FC, useRef, useState } from 'react'
import { DefaultProps } from '@Types/common'
import useChatService from '@Hook/useChatService'
import '@Style/chat/ChatInput.css';
import Logger from 'node-logger-web';
import classNames from 'classnames';
import toast from 'react-hot-toast';
import useSettingsProvider from '@Hook/useSettingsProvider';
import Strings from '@Const/strings';
import useKeyboard from '@Hook/useKeyboard';
import wait from '@Util/wait';
import AppError, { ErrorCode, ExtendedError } from '@Class/error';

const log = new Logger('Component<ChatInput>', import.meta.env.VITE_LOGGING === 'true')

const ChatInput: FC<DefaultProps> = ({ user }) => {

    const { sendMessage } = useChatService(user, { disableFetch: true })
    const { settings: { sendOnEnter } } = useSettingsProvider();
    const [isLoading, setIsLoading] = useState(false);
    const inputRef = useRef<HTMLTextAreaElement>(null)

    const onSend = async () => {
        try {
            if (!inputRef.current) return;
            if (inputRef.current.value.trim() === '') {
                inputRef.current.value = '';
                throw new AppError(ErrorCode.MISSING_VALUE, "Message field is empty", { logger: log });
            };

            log.d("Input send button clicked!", inputRef.current.value);
            setIsLoading(true)
            sendMessage(inputRef.current.value, () => { wait.sync(250, () => { setIsLoading(false) }) })
            inputRef.current.value = '';
        } catch (error) {
            setIsLoading(false);
            log.e("Could not send message \n", error);

            if ((error as ExtendedError).code === ErrorCode.MISSING_VALUE) {
                toast.error(Strings.Errors.MESSAGE_MISSING)
            }
        }
    }

    const { onKeyDown, onKeyUp } = useKeyboard(onSend, Boolean(sendOnEnter.value));


    return (
        <section className='chat-input w-full'>
            <textarea
                ref={inputRef}
                className="textarea w-full max-w mx-1"
                placeholder={Strings.Placeholder.MESSAGE_INPUT}
                onKeyUp={onKeyUp} onKeyDown={onKeyDown} />
            <button className="btn btn-secondary mx-1 h-full" onClick={onSend}>
                <div className={classNames(isLoading ? "pending" : "")}>
                    <span className="fa-regular fa-paper-plane" />
                    <span className="loading loading-spinner loading-sm" />
                </div>
            </button>
        </section>
    )
}

export default ChatInput
import { FC, useRef, useState } from 'react'
import { DefaultProps, ExtendedCSSProperties } from '@Types/common'
import useChatService from '@Hook/useChatService'
import '@Style/chat/ChatInput.css';
import Logger from 'node-logger-web';
import classNames from 'classnames';
import toast from 'react-hot-toast';
import Strings from '@Const/strings';
import useKeyboard from '@Hook/useKeyboard';
import wait from '@Util/wait';
import AppError, { ErrorCode, ExtendedError } from '@Class/Error';
import useSettingsStore from '@Hook/useSettingsStore';

const log = new Logger('Component<ChatInput>', import.meta.env.VITE_LOGGING === 'true')

const ChatInput: FC<DefaultProps> = ({ user }) => {

    const { sendMessage } = useChatService(user, { disableFetch: true })
    const { settings: { sendOnEnter } } = useSettingsStore();
    const [isLoading, setIsLoading] = useState(false);
    const inputRef = useRef<HTMLTextAreaElement>(null)

    const onMessageSent = () => {
        wait.sync(250, () => { setIsLoading(false) })
    }

    const onSend = async () => {
        try {
            if (!inputRef.current) return;
            if (inputRef.current.value.trim() === '') {
                inputRef.current.value = '';
                throw new AppError(ErrorCode.MISSING_VALUE, "Message field is empty", { logger: log });
            };

            const message = inputRef.current.value;
            inputRef.current.value = '';

            log.d("Input send button clicked!", message);
            setIsLoading(true)
            sendMessage(message, onMessageSent)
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
        <section className='chat-input w-full' style={{ "--user-color": user.color } as ExtendedCSSProperties}>
            <textarea
                ref={inputRef}
                className='textarea w-11/12'
                placeholder={Strings.Placeholder.MESSAGE_INPUT}
                onKeyUp={onKeyUp}
                onKeyDown={onKeyDown}
            />
            <button className="btn btn-secondary h-full" onClick={onSend}>
                <div className={classNames(isLoading ? "pending" : "")}>
                    <span className="fa-regular fa-paper-plane" />
                    <span className="loading loading-spinner loading-sm" />
                </div>
            </button>
        </section>
    )
}

export default ChatInput
import { FC, useCallback, useEffect, useRef, useState } from 'react'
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
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import MarkdownPreview from '@App/components/common/MarkdownPreview';
import Button from '../components/common/Button';

const log = new Logger('Component<ChatInput>', import.meta.env.VITE_LOGGING === 'true')

const ChatInput: FC<DefaultProps> = ({ user }) => {

    const { sendMessage } = useChatService(user, { disableFetch: true })
    const { settings: { sendOnEnter } } = useSettingsStore();
    const [isLoading, setIsLoading] = useState(false);
    const inputRef = useRef<HTMLTextAreaElement>(null);
    const [inputText, setInputText] = useState<string>('');
    const { settings: { showMessagePreview }, toggleSetting } = useSettingsStore();

    const onMessageSent = () => {
        wait.sync(250, () => { setIsLoading(false) })
    }

    const onInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (!showMessagePreview.value) return;

        setInputText(e.target.value)
    }

    const onSend = useCallback(async () => {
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

            if (showMessagePreview.value) {
                toggleSetting("showMessagePreview")
                setInputText('');
            }
        } catch (error) {
            setIsLoading(false);
            log.e("Could not send message \n", error);

            if ((error as ExtendedError).code === ErrorCode.MISSING_VALUE) {
                toast.error(Strings.Errors.MESSAGE_MISSING)
            }
        }
    }, [showMessagePreview.value, inputRef.current])

    const { onKeyDown, onKeyUp } = useKeyboard(
        onSend,
        Boolean(sendOnEnter.value)
    );

    useEffect(() => {
        console.log("isLoading", isLoading)
    }, [isLoading])

    return (
        <section className='chat-input w-full' style={{ "--user-color": user.color } as ExtendedCSSProperties}>
            <section className={classNames('chat-input-preview', { 'hide': !showMessagePreview.value })}>
                <MarkdownPreview message={inputText} user={user} />
            </section>
            <section className='input-container lg:w-11/12 w-9/12'>
                <textarea
                    ref={inputRef}
                    className='textarea size-full'
                    placeholder={Strings.Placeholder.MESSAGE_INPUT}
                    onKeyUp={onKeyUp}
                    onKeyDown={onKeyDown}
                    onChange={onInputChange}
                />
                <section className='input-tools right-2 top-1.5'>
                    <Button
                        className='btn-ghost btn-circle btn-xs preview-btn'
                        tooltipPos='left'
                        tooltip={`${showMessagePreview.value ? "Hide" : "Show"} message preview`}
                        onClick={() => { toggleSetting("showMessagePreview") }}>
                        <FontAwesomeIcon icon={showMessagePreview.value ? faEyeSlash : faEye} />
                    </Button>
                </section>
            </section>

            <Button className='size-full submit-btn' disabled={isLoading} tooltipClassName='h-full lg:w-1/12 w-3/12' tooltip='Send message' onClick={onSend}>
                <label className="swap swap-rotate">
                    <input type="checkbox" disabled checked={!isLoading} />
                    <span className="swap-off loading loading-spinner loading-sm" />
                    <span className="swap-on fa-regular fa-paper-plane" />
                </label>
            </Button>
        </section>
    )
}

export default ChatInput
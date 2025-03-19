import '@Style/components/chat/ChatInput.css';
import React, { FC, useCallback, useRef, useState } from 'react'
import classNames from 'classnames';
import toast from 'react-hot-toast';
import Logger from 'node-logger-web';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { DefaultProps, ExtendedCSSProperties } from '@Types/common'
import AppError from '@Class/Error';
import { wait } from '@Lib/utils';
import useSettingsStore from '@Store/settings';
import { useMessageService, useKeyboard } from '@Hooks'
import { MarkdownPreview } from '@Component/features/markdown';
import { Button } from '@Component/common';
import { Swap } from '../../common/Swap';

const log = new Logger('Component<ChatInput>', import.meta.env.VITE_LOGGING === 'true')

const ChatInput: FC<DefaultProps> = React.memo(({ user }) => {

    const { sendMessage } = useMessageService(user, { disableFetch: true })
    const { settings: { sendOnEnter, showMessagePreview }, toggleSetting } = useSettingsStore();
    const [isLoading, setIsLoading] = useState(false);
    const [inputText, setInputText] = useState<string>('');
    const inputRef = useRef<HTMLTextAreaElement>(null);

    const onMessageSent = () => {
        wait.sync(250, () => { setIsLoading(false) })
    }

    const onInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (!showMessagePreview.value) return;

        setInputText(e.target.value)
    }

    const onSend = useCallback(async () => {
        try {
            if (!inputRef.current || isLoading) return;
            if (inputRef.current.value.trim() === '') {
                inputRef.current.value = '';
                throw new AppError('MISSING_VALUE', "Message field is empty", {
                    logger: log, cb: () => {
                        toast.error("Please, write a message.")
                    }
                });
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
        }
    }, [showMessagePreview.value, inputRef.current, isLoading])

    const { onKeyDown, onKeyUp } = useKeyboard(
        onSend,
        Boolean(sendOnEnter.value)
    );

    return (
        <section className='chat-input w-full'>
            <section className={classNames('chat-input-preview', { 'hide': !showMessagePreview.value })}>
                <MarkdownPreview message={inputText} user={user} />
            </section>
            <section className='input-container lg:w-10/12 w-9/12'>
                <textarea
                    ref={inputRef}
                    name='message-input'
                    className='textarea size-full'
                    placeholder={"Type your message here..."}
                    onKeyUp={onKeyUp}
                    onKeyDown={onKeyDown}
                    onChange={onInputChange}
                />
                <section className='input-tools'>
                    <Button
                        name='message-preview-trigger'
                        className='btn-ghost btn-circle btn-xs '
                        tooltipPos='left'
                        tooltip={`${showMessagePreview.value ? "Hide" : "Show"} message preview`}
                        onClick={() => { toggleSetting("showMessagePreview") }}>
                        <Swap
                            swap={Boolean(showMessagePreview.value)}
                            from={<FontAwesomeIcon icon={faEye} />}
                            to={<FontAwesomeIcon icon={faEyeSlash} />}
                        />
                    </Button>
                </section>
            </section>

            <Button
                name='send-message'
                className='size-full submit-btn btn-user'
                disabled={isLoading}
                tooltipClassName='h-full lg:w-1/12 w-2/12'
                tooltip='Send message'
                onClick={onSend}>
                <Swap
                    swap={isLoading}
                    from={<FontAwesomeIcon icon={faPaperPlane} />}
                    to={<span className='loading loading-spinner loading-sm' />}
                />
            </Button>
        </section>
    )
})

export default ChatInput
import { ChatUser } from '@App/types/common'
import ChatBubble from '@Chat/Bubble'
import { FC } from 'react'
import Strings from '@Const/strings';

interface MarkdownPreviewProps {
    message: string,
    user: ChatUser
}

const MarkdownPreview: FC<MarkdownPreviewProps> = ({ message, user }) => {
 

    return (
        <ChatBubble
            message={{
                _id: '0',
                message: message?.trim() !== '' ? message : Strings.Placeholder.MESSAGE_PREVIEW,
                timestamp: '0',
                user
            }}
            pos='end'
            hideUser
            disableAnimation
        />
    )
}

export default MarkdownPreview
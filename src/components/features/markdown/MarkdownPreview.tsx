import React, { FC } from 'react'
import { ChatUser } from '@Types/common'
import { ChatBubble } from '@Component/features/chat'

interface MarkdownPreviewProps {
    message: string,
    user: ChatUser
}

const MarkdownPreview: FC<MarkdownPreviewProps> = React.memo(({ message, user }) => (
    <ChatBubble
        message={{
            _id: '0',
            message: message?.trim() !== '' ? message : "> Please start writing a message", 
            timestamp: '0',
            user
        }}
        pos='end'
        hideUser
        disableAnimation
    />
))

export default MarkdownPreview
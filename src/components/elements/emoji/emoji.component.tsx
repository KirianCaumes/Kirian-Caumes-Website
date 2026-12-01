import React from 'react'
import type { ReactElement } from 'react'

export interface EmojiProps {
    /** Label */
    readonly label: string
    /** Emoji */
    readonly emoji: string
}

/**
 * An emoji
 * @returns JSX.Element
 */
export default function Emoji({ label, emoji }: EmojiProps): ReactElement {
    return (
        <span
            aria-hidden={label ? 'false' : 'true'}
            aria-label={label || ''}
            // eslint-disable-next-line jsx-a11y/prefer-tag-over-role -- An emoji is text: the role names it, an <img> would need a picture
            role="img"
        >
            {emoji}
        </span>
    )
}

import classNames from 'classnames'
import React from 'react'
import styles from 'components/elements/title/title.module.scss'
import type { ComponentProps, ReactElement } from 'react'

export interface TitleProps extends Pick<ComponentProps<'h1'>, 'children' | 'className'> {
    /** Level */
    readonly level?: 1 | 2 | 3 | 4 | 5 | 6
    /** IsSubtitle */
    readonly isSubtitle?: boolean
    /** IsCentered */
    readonly isCentered?: boolean
}

/**
 * A title
 * @returns JSX.Element
 */
export default function Title({
    level = 2,
    isSubtitle = false,
    isCentered = false,
    children = null,
    className = '',
}: TitleProps): ReactElement {
    /** Title element */
    const El = `h${level}` as const

    return (
        <El className={classNames(styles.title, { [styles.subtitle]: isSubtitle }, { [styles['is-centered']]: isCentered }, className)}>
            {children}
        </El>
    )
}

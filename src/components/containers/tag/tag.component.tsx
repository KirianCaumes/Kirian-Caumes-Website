import classNames from 'classnames'
import React from 'react'
import styles from 'components/containers/tag/tag.module.scss'
import type { ComponentProps, ReactElement } from 'react'

export interface TagProps extends Pick<ComponentProps<'span'>, 'children'> {
    /** Color */
    readonly color: 'tertiary' | 'secondary' | 'primary' | 'primary-dark'
}

/**
 * A tag
 * @returns JSX.Element
 */
export default function Tag({ children, color }: TagProps): ReactElement {
    return <span className={classNames(styles.tag, styles[`is-${color}`])}>{children}</span>
}

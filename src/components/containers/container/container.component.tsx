import classNames from 'classnames'
import React from 'react'
import styles from 'components/containers/container/container.module.scss'
import type { ComponentProps, ReactElement } from 'react'

export interface ContainerProps extends Pick<ComponentProps<'p'>, 'children' | 'className'> {}

/**
 * A container for element
 * @returns JSX.Element
 */
export default function Container({ children, className }: ContainerProps): ReactElement {
    return <div className={classNames(styles.container, className)}>{children}</div>
}

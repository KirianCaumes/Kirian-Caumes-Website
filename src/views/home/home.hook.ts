import { useMemo } from 'react'
import { publicRuntimeConfig } from 'config.const'
import type { HomeProps } from 'views/home/home.component'

export type UseHomeHookParams = Pick<HomeProps, 'now'>

/**
 * Use Home page hook
 * @returns UseIndexHookReturns
 */
export default function useHome({ now }: UseHomeHookParams) {
    const age = useMemo(() => Math.abs(new Date(now.getTime() - new Date(1997, 1, 21).getTime()).getUTCFullYear() - 1970), [now])
    const workingYears = useMemo(() => {
        const monthDiff = now.getMonth() - new Date(2016, 8).getMonth()
        const yearDiff = now.getFullYear() - new Date(2016, 8).getFullYear()
        const diff = monthDiff + yearDiff * 12
        return Math.ceil(diff / 12)
    }, [now])

    return {
        publicRuntimeConfig,
        age,
        workingYears,
    }
}

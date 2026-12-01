import { publicRuntimeConfig } from 'config.const'

/**
 * Use Layout hook
 * @returns JSX.Element
 */
export default function useLayout() {
    return {
        publicRuntimeConfig,
        currentYear: new Date().getFullYear(),
    }
}

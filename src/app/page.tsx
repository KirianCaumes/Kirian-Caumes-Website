import { structuredData } from 'lib/structured-data.const'
import Home from 'views/home/home.component'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    alternates: { canonical: '/' },
}

export const revalidate = 604800 // Revalidate every 7 days (in seconds)

/**
 * Home route (`/`). Title/description are inherited from the root layout metadata.
 * @returns The home page
 */
export default function Page() {
    return (
        <>
            {/* Captured once at (pre)render so date-derived text matches between server HTML and client hydration */}
            {/* eslint-disable-next-line react/purity -- A server page: the date is taken once per prerender, as the hydration requires */}
            <Home now={new Date()} />
            <script
                // eslint-disable-next-line react/no-danger -- JSON-LD has to be inlined in its script tag, built from our own data
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
                type="application/ld+json"
            />
        </>
    )
}

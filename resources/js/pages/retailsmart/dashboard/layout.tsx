import { usePage } from '@inertiajs/react'
import { router } from '@inertiajs/react'
import { useEffect } from 'react'

/**
 * Legacy dashboard layout - redirects to new /c/[slug] path structure.
 * This handles old bookmarks and links that don't include the company slug.
 *
 * NOTE: In Inertia, server-side redirects are handled by Laravel middleware.
 * This client-side component receives props from the controller and handles redirects.
 */
export default function DashboardLayout({
    children,
    redirectUrl,
}: {
    children: React.ReactNode
    redirectUrl?: string | null
}) {
    const { auth } = usePage().props as any

    useEffect(() => {
        // If controller provided a redirect URL, navigate to it
        if (redirectUrl) {
            router.visit(redirectUrl, { replace: true })

            return
        }

        // If no auth data, redirect to login
        if (!auth?.user) {
            router.visit('/login', { replace: true })

            return
        }

        // If user has tenantSlug, redirect to company dashboard
        if (auth.user?.tenantSlug) {
            router.visit(`/c/${auth.user.tenantSlug}/dashboard`, { replace: true })

            return
        }

        // No company - redirect to account page
        router.visit('/account', { replace: true })
    }, [redirectUrl, auth])

    // Show loading state while redirecting
    if (redirectUrl || !auth?.user) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    return <>{children}</>
}

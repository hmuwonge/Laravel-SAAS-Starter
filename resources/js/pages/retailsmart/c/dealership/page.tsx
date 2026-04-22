import { router, usePage } from '@inertiajs/react'
'use client'

import { useEffect } from 'react'

// Dealership module landing page - redirect to vehicle inventory
export default function DealershipPage() {
  // router from @inertiajs/react
  // params from page props
  const page = usePage()
  const slug = (page.props as any).tenant?.slug as string

  useEffect(() => {
    router.visit(`/c/${slug}/dealership/inventory`)
  }, [router, slug])

  return null
}

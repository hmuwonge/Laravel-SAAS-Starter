import { router, usePage } from '@inertiajs/react'
'use client'

import { useEffect } from 'react'

export default function CompanyIndexPage() {
  // params from page props
  // router from @inertiajs/react
  const page = usePage()
  const slug = (page.props as any).tenant?.slug as string

  useEffect(() => {
    if (slug) {
      router.visit(`/c/${slug}/dashboard`, { replace: true })
    }
  }, [router, slug])

  return null
}

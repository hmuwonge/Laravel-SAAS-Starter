import { router, usePage } from '@inertiajs/react'
'use client'

import { useEffect } from 'react'

// Restaurant module landing page - redirect based on role
export default function RestaurantPage() {
  // router from @inertiajs/react
  // params from page props
  const page = usePage()
  const slug = (page.props as any).tenant?.slug as string
  const role = (page.props as any).tenant?.role as string

  useEffect(() => {
    if (!role) {
return
}

    if (role === 'chef') {
      router.visit(`/c/${slug}/restaurant/kitchen`)
    } else {
      router.visit(`/c/${slug}/restaurant/orders`)
    }
  }, [router, slug, role])

  return null
}

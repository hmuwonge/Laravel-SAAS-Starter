'use client'

import { router } from '@inertiajs/react'
import { useEffect } from 'react'

export default function NewSitePage() {
  useEffect(() => {
    router.visit('/account/companies/new')
  }, [])

  return null
}

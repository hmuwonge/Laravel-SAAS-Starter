'use client'

import { router } from '@inertiajs/react'
import { useEffect } from 'react'
import { useCompany } from '@/components/providers/CompanyContextProvider'

export default function BarcodePage() {
  const { tenantSlug } = useCompany()

  useEffect(() => {
    if (tenantSlug) {
      router.visit(`/c/${tenantSlug}/barcode/print`, { replace: true })
    }
  }, [tenantSlug])

  return null
}

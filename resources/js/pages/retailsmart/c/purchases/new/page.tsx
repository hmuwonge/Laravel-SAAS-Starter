import { router } from '@inertiajs/react'
'use client'

import { useEffect } from 'react'
import { useCompany } from '@/components/providers/CompanyContextProvider'

export default function TenantNewPurchasePage() {
  const { tenantSlug } = useCompany()

  useEffect(() => {
    if (!tenantSlug) {
      return
    }
    router.visit(`/c/${tenantSlug}/buying`, { replace: true })
  }, [tenantSlug])

  return null
}

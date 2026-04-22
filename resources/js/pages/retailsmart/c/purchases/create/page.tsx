import { router } from '@inertiajs/react'
'use client'

import { useEffect } from 'react'
import { useCompany } from '@/components/providers/CompanyContextProvider'

export default function TenantPurchaseCreateRedirectPage() {
  const { tenantSlug } = useCompany()

  useEffect(() => {
    if (!tenantSlug) {
      return
    }
    router.visit(`/c/${tenantSlug}/purchases/new`, { replace: true })
  }, [tenantSlug])

  return null
}

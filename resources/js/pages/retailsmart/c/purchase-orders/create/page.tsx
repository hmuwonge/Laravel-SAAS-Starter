import { router } from '@inertiajs/react'
'use client'

import { useEffect } from 'react'
import { useCompany } from '@/components/providers/CompanyContextProvider'

export default function TenantPurchaseOrderCreateRedirectPage() {
  const { tenantSlug } = useCompany()

  useEffect(() => {
    if (!tenantSlug) {
      return
    }
    router.visit(`/c/${tenantSlug}/purchase-requisitions`, { replace: true })
  }, [tenantSlug])

  return null
}

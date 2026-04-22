'use client'

import { router } from '@inertiajs/react'
import { useEffect } from 'react'
import { useCompany } from '@/components/providers/CompanyContextProvider'

export default function SettingsFilesPage() {
  const { tenantSlug } = useCompany()

  useEffect(() => {
    if (tenantSlug) {
      router.visit(`/c/${tenantSlug}/files`, { replace: true })
    }
  }, [tenantSlug])

  return null
}

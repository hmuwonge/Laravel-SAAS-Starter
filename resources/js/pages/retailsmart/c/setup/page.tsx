'use client'

import { useState, useEffect } from 'react'
import { PageLoading } from '@/components/ui/loading-spinner'
import { SetupCompletePage } from './_components/SetupCompletePage'
import { SetupWizard } from './_components/SetupWizard'

interface SetupPageProps {
  params: { slug: string }
}

export default function SetupPage({ params }: SetupPageProps) {
  const { slug } = params
  const [setupCompleted, setSetupCompleted] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/c/${slug}/setup-status`)
      .then(res => res.json())
      .then(data => setSetupCompleted(data.setupCompleted))
      .catch(() => setSetupCompleted(false))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return <PageLoading />
  }

  if (setupCompleted) {
    return <SetupCompletePage slug={slug} />
  }

  return <SetupWizard companySlug={slug} />
}

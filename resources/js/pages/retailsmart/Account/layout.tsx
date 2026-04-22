import React from 'react';
import { ActivityTracker } from '@/components/auth/ActivityTracker'
import { SessionValidator } from '@/components/auth/SessionValidator'
import { ClientProviders } from '@/components/layout/ClientProviders'
import { SystemAnnouncement } from '@/components/layout/SystemAnnouncement'
import { AccountShell } from '@/layouts/account/AccountShell'

// Note: Account layout for Laravel Inertia
// Server-side auth is handled by Laravel middleware
// Client components receive session via Inertia props
export default function AccountLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClientProviders>
      <SessionValidator scope="account">
        <ActivityTracker scope="account" />
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <SystemAnnouncement />
          <AccountShell>
            {children}
          </AccountShell>
        </div>
      </SessionValidator>
    </ClientProviders>
  )
}

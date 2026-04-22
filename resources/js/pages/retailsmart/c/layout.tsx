// Laravel Inertia layout wrapper
// Note: Server-side auth and DB logic should be in Laravel PHP middleware
// This is a simplified client-side version

import { usePage } from '@inertiajs/react'
import { ActivityTracker } from '@/components/auth/ActivityTracker'
import { SessionProvider } from '@/components/auth/SessionProvider'
import { SessionValidator } from '@/components/auth/SessionValidator'
import { ChatHub } from '@/components/chat/ChatHub'
import { ClientProviders } from '@/components/layout/ClientProviders'
import { ConditionalSidebar } from '@/components/layout/ConditionalSidebar'
import { Navbar } from '@/components/layout/Navbar'
import { StorageBanner } from '@/components/layout/StorageBanner'
import { SubdomainUrlCleaner } from '@/components/layout/SubdomainUrlCleaner'
import { SystemAnnouncement } from '@/components/layout/SystemAnnouncement'
import { ToastProvider } from '@/components/layout/ToastProvider'
import { TrialBanner } from '@/components/layout/TrialBanner'
import { CompanyContextProvider } from '@/components/providers/CompanyContextProvider'

interface CompanyLayoutProps {
  children: React.ReactNode
}

export default function CompanyLayout({
  children,
}: CompanyLayoutProps) {
  const { props } = usePage()
  const tenant = (props as any).tenant as { slug: string; name: string; id: string; role: string; isOwner: boolean; currency: string; dateFormat: string; timeFormat: string; businessType: string } | null
  const slug = tenant?.slug ?? ''

  return (
      <SessionProvider>
          <CompanyContextProvider
              value={{
                  tenantId: tenant?.id ?? '',
                  tenantSlug: slug,
                  tenantName: tenant?.name ?? '',
                  businessType: tenant?.businessType ?? '',
                  role: tenant?.role ?? '',
                  isOwner: tenant?.isOwner ?? false,
                  currency: tenant?.currency ?? 'UGX',
                  dateFormat: tenant?.dateFormat ?? 'MM/DD/YYYY',
                  timeFormat: tenant?.timeFormat ?? 'HH:mm',
              }}
          >
              <SessionValidator scope="company" tenantSlug={slug}>
                  <ActivityTracker scope="company" tenantSlug={slug} />
                  <ClientProviders>
                      <SubdomainUrlCleaner />
                      <div
                          className="flex min-h-screen flex-col"
                          style={{ backgroundColor: 'var(--page-bg)' }}
                      >
                          <Navbar
                              companySlug={slug}
                              tenantName={''}
                              userEmail={''}
                          />
                          <div className="flex flex-1">
                              <ConditionalSidebar companySlug={slug} />
                              <main className="min-w-0 flex-1">
                                  <SystemAnnouncement />
                                  <TrialBanner companySlug={slug} />
                                  <StorageBanner companySlug={slug} />
                                  <div className="p-5">{children}</div>
                              </main>
                          </div>
                          <ToastProvider />
                          <ChatHub />
                      </div>
                  </ClientProviders>
              </SessionValidator>
          </CompanyContextProvider>
      </SessionProvider>
  );
}


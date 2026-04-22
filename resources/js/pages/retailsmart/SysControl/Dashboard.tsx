import { Link } from '@inertiajs/react'
import {
  Users,
  Building2,
  CreditCard,
  Clock,
  CheckCircle,
  Database,
  HardDrive,
  TrendingUp,
  AlertTriangle,
  Lock,
  Zap,
  Bell,
  Settings,
  Ticket,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import AdminLayout from '@/layouts/admin-layout'
import { Head } from '@inertiajs/react'
import { cn } from '@/lib/utils'
import { formatCurrencyWithSymbol } from '@/components/utils/currency'

const routes = {
  notifications: '/admin/notifications',
  subscriptions: '/admin/subscriptions',
  payments: '/admin/payments',
  settings: '/admin/settings',
  users: '/admin/users',
  coupons: '/admin/coupons',
}

interface Stats {
  totalAccounts: number
  totalTenants: number
  activeSubscriptions: number
  freeSubscriptions: number
  lockedSubscriptions: number
  pastDueSubscriptions: number
  pendingPayments: number
  successfulPayhere: number
  mrr: number
  arr: number
  revenueThisMonth: number
  pendingTotal: number
  activeCouponsCount: number
  isSeasonalOfferActive: boolean
  seasonalOffer: {
    enabled?: boolean
    title?: string
    discountPercent?: number
    validUntil?: string
  } | null
}

interface TierBreakdown {
  tier_name: string
  count: number
}

interface AtRiskCompany {
  tenant_name: string
  tenant_slug: string
  storage_bytes: number
  file_storage_bytes: number
  max_db: number
  max_files: number
  tier_name: string
}

interface RecentPayment {
  id: string
  amount: string
  created_at: string
  account?: {
    full_name: string
    email: string
  } | null
}

interface RecentAccount {
  id: string
  full_name: string
  email: string
  created_at: string
}

interface Props {
  stats: Stats
  tierBreakdown: TierBreakdown[]
  atRiskCompanies: AtRiskCompany[]
  recentPendingPayments: RecentPayment[]
  recentAccounts: RecentAccount[]
}

export default function SysControlDashboard({
  stats,
  tierBreakdown,
  atRiskCompanies,
  recentPendingPayments,
  recentAccounts,
}: Props) {
  const quickActions = [
    {
      label: 'Send Notification',
      href: routes.notifications,
      icon: Bell,
      color:
        'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50',
      iconBg: 'bg-blue-100 dark:bg-blue-800',
    },
    {
      label: 'View Subscriptions',
      href: routes.subscriptions,
      icon: Clock,
      color:
        'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/50',
      iconBg: 'bg-amber-100 dark:bg-amber-800',
    },
    {
      label: 'Review Payments',
      href: routes.payments,
      icon: CreditCard,
      color:
        'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/50',
      iconBg: 'bg-emerald-100 dark:bg-emerald-800',
    },
    {
      label: 'Manage Settings',
      href: routes.settings,
      icon: Settings,
      color:
        'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/50',
      iconBg: 'bg-purple-100 dark:bg-purple-800',
    },
  ]

  return (
    <AdminLayout>
      <Head title="SysControl Dashboard" />
      <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            SysControl Dashboard
          </h2>
          <p className="text-sm text-muted-foreground">
            Platform administration and monitoring
          </p>
        </div>

        {/* Quick Actions Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-md border border-transparent transition-all',
                    action.color
                  )}
                >
                  <div
                    className={cn('w-9 h-9 rounded flex items-center justify-center', action.iconBg)}
                  >
                    <action.icon className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-sm font-medium">{action.label}</span>
                  <ArrowRight className="w-4 h-4 ml-auto opacity-50" />
                </Link>
              ))}
        </div>

        {/* Revenue Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-md p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-emerald-100">
                      Monthly Recurring Revenue
                    </p>
                    <p className="text-3xl font-bold mt-1">
                      {formatCurrencyWithSymbol(stats.mrr, 'USD')}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-md flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-sm text-emerald-100 mt-2">
                  ARR: {formatCurrencyWithSymbol(stats.arr, 'USD')}
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-md p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-100">
                      Revenue This Month
                    </p>
                    <p className="text-3xl font-bold mt-1">
                      {formatCurrencyWithSymbol(stats.revenueThisMonth, 'USD')}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-md flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-sm text-blue-100 mt-2">
                  PayHere + bank deposits since{' '}
                  {new Date().toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-md p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-100">
                      Pending Payments
                    </p>
                    <p className="text-3xl font-bold mt-1">
                      {formatCurrencyWithSymbol(stats.pendingTotal, 'USD')}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-md flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                </div>
                <Link
                  href={routes.payments}
                  className="text-sm text-orange-100 hover:text-white mt-2 inline-block"
                >
                  {stats.pendingPayments} bank deposits to review →
                </Link>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-md p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-100">
                      PayHere Transactions
                    </p>
                    <p className="text-3xl font-bold mt-1">
                      {stats.successfulPayhere}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-md flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                </div>
                <Link
                  href={routes.payments}
                  className="text-sm text-purple-100 hover:text-white mt-2 inline-block"
                >
                  Successful payments →
                </Link>
              </div>
            </div>

            {/* Platform Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4">
              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Total Users
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                      {stats.totalAccounts}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-md flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <Link
                  href={routes.users}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mt-2 inline-block"
                >
                  View all →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Companies
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                      {stats.totalTenants}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/40 rounded-md flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Active
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                      {stats.activeSubscriptions}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/40 rounded-md flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
                <Link
                  href={routes.subscriptions}
                  className="text-xs text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 mt-2 inline-block"
                >
                  Manage →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Free Plans
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                      {stats.freeSubscriptions}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/40 rounded-md flex items-center justify-center">
                    <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Locked
                    </p>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-1">
                      {stats.lockedSubscriptions}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-red-100 dark:bg-red-900/40 rounded-md flex items-center justify-center">
                    <Lock className="w-5 h-5 text-red-600 dark:text-red-400" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Past Due
                    </p>
                    <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-1">
                      {stats.pastDueSubscriptions}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/40 rounded-md flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Active Coupons
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                      {stats.activeCouponsCount}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900/40 rounded-md flex items-center justify-center">
                    <Ticket className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                  </div>
                </div>
                <Link
                  href="/admin/coupons"
                  className="text-xs text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 mt-2 inline-block"
                >
                  Manage →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Seasonal Offer
                    </p>
                    <p className="text-2xl font-bold mt-1">
                      {stats.isSeasonalOfferActive ? (
                        <span className="text-emerald-600 dark:text-emerald-400">
                          Active
                        </span>
                      ) : (
                        <span className="text-gray-400 dark:text-gray-500">
                          Off
                        </span>
                      )}
                    </p>
                  </div>
                  <div
                    className={cn(
                      'w-10 h-10 rounded-md flex items-center justify-center',
                      stats.isSeasonalOfferActive
                        ? 'bg-emerald-100 dark:bg-emerald-900/40'
                        : 'bg-gray-100 dark:bg-gray-700'
                    )}
                  >
                    <Sparkles
                      className={cn(
                        'w-5 h-5',
                        stats.isSeasonalOfferActive
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-gray-400 dark:text-gray-500'
                      )}
                    />
                  </div>
                </div>
                {stats.isSeasonalOfferActive && stats.seasonalOffer?.discountPercent ? (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2">
                    {stats.seasonalOffer.discountPercent}% off
                    {stats.seasonalOffer.validUntil &&
                      ` until ${new Date(stats.seasonalOffer.validUntil).toLocaleDateString()}`}
                  </p>
                ) : (
                  <Link
                    href={routes.settings}
                    className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 mt-2 inline-block"
                  >
                    Configure →
                  </Link>
                )}
              </div>
            </div>

            {/* Subscribers by Tier */}
            {tierBreakdown.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h2 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Subscribers by Tier
                </h2>
                <div className="flex flex-wrap gap-4">
                  {tierBreakdown.map((tier) => (
                    <div
                      key={tier.tier_name}
                      className="flex items-center gap-3 bg-gray-50 dark:bg-gray-700/50 rounded px-4 py-3"
                    >
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {tier.tier_name}
                      </span>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        {tier.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* At Risk Section */}
            {atRiskCompanies.length > 0 && (
              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-md p-6">
                <h2 className="font-semibold text-amber-900 dark:text-amber-300 flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-5 h-5" />
                  Attention Required
                </h2>
                <div className="space-y-3">
                  {atRiskCompanies.map((company) => {
                    const dbPercent =
                      company.max_db > 0
                        ? Math.round((company.storage_bytes / company.max_db) * 100)
                        : 0
                    const filePercent =
                      company.max_files > 0
                        ? Math.round((company.file_storage_bytes / company.max_files) * 100)
                        : 0

                    return (
                      <div
                        key={company.tenant_slug}
                        className="flex items-center justify-between bg-white dark:bg-gray-800 rounded px-4 py-3"
                      >
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {company.tenant_name}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {company.tier_name}
                          </p>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          {dbPercent >= 80 && (
                            <span
                              className={cn(
                                'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
                                dbPercent >= 95
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-yellow-100 text-yellow-700'
                              )}
                            >
                              <Database className="w-3 h-3" />
                              DB {dbPercent}%
                            </span>
                          )}
                          {filePercent >= 80 && (
                            <span
                              className={cn(
                                'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
                                filePercent >= 95
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-yellow-100 text-yellow-700'
                              )}
                            >
                              <HardDrive className="w-3 h-3" />
                              Files {filePercent}%
                            </span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Pending Payments */}
              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-gray-900 dark:text-white">
                      Pending Payments
                    </h2>
                    <Link
                      href={routes.payments}
                      className="text-sm text-blue-600 hover:text-blue-700"
                    >
                      View all
                    </Link>
                  </div>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {recentPendingPayments.length === 0 ? (
                    <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                      No pending payments
                    </div>
                  ) : (
                    recentPendingPayments.map((payment) => (
                      <div key={payment.id} className="px-6 py-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {payment.account?.full_name || 'Unknown'}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {payment.account?.email}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900 dark:text-white">
                              {formatCurrencyWithSymbol(
                                parseFloat(payment.amount),
                                'USD'
                              )}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              {new Date(payment.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Recent Accounts */}
              <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-gray-900 dark:text-white">
                      Recent Accounts
                    </h2>
                    <Link
                      href={routes.users}
                      className="text-sm text-blue-600 hover:text-blue-700"
                    >
                      View all
                    </Link>
                  </div>
                </div>
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {recentAccounts.length === 0 ? (
                    <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                      No accounts yet
                    </div>
                  ) : (
                    recentAccounts.map((account) => (
                      <div key={account.id} className="px-6 py-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {account.full_name}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {account.email}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {new Date(account.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
      </div>
    </AdminLayout>
  )
}

import { router } from '@inertiajs/react'
import { Select, Input, InputNumber, DatePicker, Modal, Switch, Button } from '@/components/ui/select'; import { Input } from '@/components/ui/input'; import { Button } from '@/components/ui/button'; import { Switch } from '@/components/ui/switch'; import { DatePicker } from '@/components/ui/date-picker'
import dayjs from 'dayjs'
import { Lock, Unlock, Calendar, Database, HardDrive, Settings, Save, X, CalendarClock, Loader2, Building2, CheckCircle, Clock, AlertCircle, XCircle, Shield } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/components/AdminLayout'
import { formatCurrencyWithSymbol } from '@/components/utils/currency'

interface Props {
  subscriptions: { data: any[]; links: any[] }
  filters: any
  stats: { total: number; active: number; trial: number; locked: number; pastDue: number }
  pricingTiers: any[]
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes === 0) {
return '0 B'
}

  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

function bytesToGB(bytes: number): string {
  if (!bytes) {
return ''
}

  return (bytes / (1024 * 1024 * 1024)).toFixed(2).replace(/\.?0+$/, '')
}

function gbToBytes(gb: string): number | null {
  if (!gb) {
return null
}

  return Math.round(parseFloat(gb) * 1024 * 1024 * 1024)
}

function StorageMiniBar({ used, limit, className = '' }: { used: number; limit: number | null; className?: string }) {
  if (!limit) {
return <span className="text-xs text-gray-400">No limit</span>
}

  const percent = Math.min((used / limit) * 100, 100)
  const isWarning = percent >= 80
  const isCritical = percent >= 95

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex-1 h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden min-w-[60px]">
        <div
          className={`h-full rounded-full ${
            isCritical ? 'bg-red-500' : isWarning ? 'bg-yellow-500' : 'bg-blue-500'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className={`text-xs font-medium whitespace-nowrap ${
        isCritical ? 'text-red-600' : isWarning ? 'text-yellow-600' : 'text-gray-500 dark:text-gray-400'
      }`}>
        {percent.toFixed(0)}%
      </span>
    </div>
  )
}

export default function SubscriptionsPage({ subscriptions, stats }: Props) {
  const [filter, setFilter] = useState<'all' | 'trial' | 'active' | 'locked' | 'past_due' | 'cancelled' | 'efris_enabled'>('all')
  const [overrideModal, setOverrideModal] = useState<any>(null)
  const [periodModal, setPeriodModal] = useState<any>(null)
  const [periodMode, setPeriodMode] = useState<'adjust' | 'exact'>('adjust')
  const [periodMonths, setPeriodMonths] = useState(1)
  const [periodDate, setPeriodDate] = useState('')
  const [periodReason, setPeriodReason] = useState('')
  const [savingPeriod, setSavingPeriod] = useState(false)
  const [overrideData, setOverrideData] = useState({ dbGB: '', fileGB: '' })
  const [savingOverride, setSavingOverride] = useState(false)
  const [efrisModal, setEfrisModal] = useState<any>(null)
  const [efrisForm, setEfrisForm] = useState({ efrisEnabled: false, efrisTin: '', efrisToken: '' })
  const [savingEfris, setSavingEfris] = useState(false)
  const [showEfrisToken, setShowEfrisToken] = useState(false)

  const filteredSubs = filter === 'all'
    ? subscriptions.data
    : filter === 'efris_enabled'
    ? subscriptions.data.filter((s: any) => s.tier?.efris_enabled)
    : subscriptions.data.filter((s: any) => s.status === filter)

  const lockSubscription = (id: string) => {
    const reason = prompt('Enter reason for locking:')

    if (reason) {
      router.patch(`/admin/subscriptions/${id}/status`, {
        status: 'locked',
        lock_reason: reason
      })
    }
  }

  const unlockSubscription = (id: string) => {
    if (confirm('Unlock this company? It will be reactivated and the deletion timer will be cleared.')) {
      router.patch(`/admin/subscriptions/${id}/status`, { status: 'active' })
    }
  }

  const openEfrisModal = (sub: any) => {
    setEfrisModal(sub)
    setEfrisForm({
      efrisEnabled: sub.tenant?.efris_enabled || false,
      efrisTin: sub.tenant?.efris_tin || '',
      efrisToken: '',
    })
    setShowEfrisToken(false)
  }

  const saveEfrisConfig = async () => {
    if (!efrisModal) return

    // Validate TIN format
    if (efrisForm.efrisTin && !/^\d{10}$/.test(efrisForm.efrisTin)) {
      alert('Invalid TIN format. Must be 10 digits.')
      return
    }

    // Validate required fields when enabling
    if (efrisForm.efrisEnabled && (!efrisForm.efrisTin || !efrisForm.efrisToken)) {
      alert('TIN and API Token are required to enable EFRIS.')
      return
    }

    setSavingEfris(true)

    try {
      const res = await fetch(`/api/admin/efris/${efrisModal.tenant_id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          efrisEnabled: efrisForm.efrisEnabled,
          efrisTin: efrisForm.efrisTin,
          efrisToken: efrisForm.efrisToken,
        }),
      })

      if (res.ok) {
        alert('✓ EFRIS configuration saved successfully')
        setEfrisModal(null)
        router.reload()
      } else {
        const data = await res.json()
        alert(`✗ ${data.error || 'Failed to save configuration'}`)
      }
    } catch {
      alert('Failed to save configuration')
    } finally {
      setSavingEfris(false)
    }
  }

  const openOverrideModal = (sub: any) => {
    setOverrideModal(sub)
    setOverrideData({
      dbGB: sub.override_database_bytes ? bytesToGB(sub.override_database_bytes) : '',
      fileGB: sub.override_file_storage_bytes ? bytesToGB(sub.override_file_storage_bytes) : '',
    })
  }

  const saveOverride = () => {
    if (!overrideModal) {
return
}

    setSavingOverride(true)
    router.patch(`/admin/subscriptions/${overrideModal.id}/override-storage`, {
      override_database_bytes: overrideData.dbGB ? gbToBytes(overrideData.dbGB) : null,
      override_file_storage_bytes: overrideData.fileGB ? gbToBytes(overrideData.fileGB) : null,
    }, {
      onSuccess: () => {
        setSavingOverride(false)
        setOverrideModal(null)
      },
      onError: () => setSavingOverride(false),
    })
  }

  const openPeriodModal = (sub: any) => {
    setPeriodModal(sub)
    setPeriodMode('adjust')
    setPeriodMonths(1)
    setPeriodReason('')
    const endDate = sub.status === 'trial' && sub.trial_ends_at
      ? sub.trial_ends_at
      : sub.current_period_end
    setPeriodDate(endDate ? new Date(endDate).toISOString().split('T')[0] : '')
  }

  const savePeriod = () => {
    if (!periodModal) {
return
}

    setSavingPeriod(true)

    if (periodMode === 'adjust') {
      router.patch(`/admin/subscriptions/${periodModal.id}/adjust-period`, {
        months: periodMonths,
        reason: periodReason,
      }, {
        onSuccess: () => {
          setSavingPeriod(false)
          setPeriodModal(null)
        },
        onError: () => setSavingPeriod(false),
      })
    } else {
      router.patch(`/admin/subscriptions/${periodModal.id}/set-period`, {
        end_date: periodDate,
        reason: periodReason,
      }, {
        onSuccess: () => {
          setSavingPeriod(false)
          setPeriodModal(null)
        },
        onError: () => setSavingPeriod(false),
      })
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
            <CheckCircle className="w-3 h-3" />
            Active
          </span>
        )
      case 'trial':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
            <Clock className="w-3 h-3" />
            Free
          </span>
        )
      case 'past_due':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">
            <AlertCircle className="w-3 h-3" />
            Past Due
          </span>
        )
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full">
            <XCircle className="w-3 h-3" />
            Cancelled
          </span>
        )
      case 'locked':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full">
            <Lock className="w-3 h-3" />
            Locked
          </span>
        )
      default:
        return null
    }
  }

  return (
    <AdminLayout title="Subscriptions" currentPage="subscriptions">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Subscriptions</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Manage company subscriptions and storage overrides</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap">
          {(['all', 'trial', 'active', 'past_due', 'locked', 'cancelled', 'efris_enabled'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                filter === status
                  ? 'bg-gray-900 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {status === 'past_due' ? 'Past Due' : status === 'locked' ? 'Locked' : status === 'trial' ? 'Free' : status === 'efris_enabled' ? 'EFRIS Enabled' : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Subscriptions Table */}
        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Company
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Owner
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Plan
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  DB Storage
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  File Storage
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Status
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Expires
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredSubs.map((sub: any) => {
                const dbLimit = sub.override_database_bytes || sub.pricing_tier?.max_database_bytes || null
                const fileLimit = sub.override_file_storage_bytes || sub.pricing_tier?.max_file_storage_bytes || null
                const dbUsed = sub.usage?.database_bytes || 0
                const fileUsed = sub.usage?.file_storage_bytes || 0
                const dbPercent = dbLimit ? (dbUsed / dbLimit) * 100 : 0
                const filePercent = fileLimit ? (fileUsed / fileLimit) * 100 : 0
                const isNearLimit = dbPercent >= 80 || filePercent >= 80

                return (
                  <tr key={sub.id} className={`hover:bg-gray-50 dark:hover:bg-gray-700 ${isNearLimit ? 'bg-amber-50/50 dark:bg-amber-900/20' : ''}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded flex items-center justify-center ${
                          isNearLimit ? 'bg-amber-100 dark:bg-amber-900/30' : 'bg-gray-100 dark:bg-gray-700'
                        }`}>
                          <Building2 className={`w-5 h-5 ${isNearLimit ? 'text-amber-600' : 'text-gray-500 dark:text-gray-400'}`} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{sub.tenant?.name || 'Unknown'}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{sub.tenant?.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-gray-900 dark:text-white">{sub.billing_account?.full_name || '-'}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{sub.billing_account?.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-gray-900 dark:text-white">{sub.pricing_tier?.display_name || sub.pricing_tier?.name || 'N/A'}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {sub.subscribed_price_monthly
                          ? `${formatCurrencyWithSymbol(sub.subscribed_price_monthly, 'USD')}/mo`
                          : sub.pricing_tier?.price_monthly ? `${formatCurrencyWithSymbol(sub.pricing_tier.price_monthly, 'USD')}/mo` : ''}
                      </p>
                      {sub.subscribed_price_monthly && sub.pricing_tier?.price_monthly && Number(sub.subscribed_price_monthly) !== Number(sub.pricing_tier.price_monthly) && (
                        <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium rounded bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 mt-1">
                          Grandfathered
                        </span>
                      )}
                      {sub.pricing_tier?.efris_enabled && (
                        <div className="flex items-center gap-1 mt-1">
                          <Shield className="w-3 h-3 text-green-500" />
                          <span className="text-[10px] text-green-600 dark:text-green-400 font-medium">EFRIS Enabled</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="min-w-[120px]">
                        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mb-1">
                          <Database className="w-3 h-3" />
                          {formatBytes(dbUsed)} / {dbLimit ? formatBytes(dbLimit) : '∞'}
                        </div>
                        <StorageMiniBar used={dbUsed} limit={dbLimit} />
                        {sub.override_database_bytes && (
                          <p className="text-[10px] text-purple-600 dark:text-purple-400 mt-0.5">Override active</p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="min-w-[120px]">
                        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mb-1">
                          <HardDrive className="w-3 h-3" />
                          {formatBytes(fileUsed)} / {fileLimit ? formatBytes(fileLimit) : '∞'}
                        </div>
                        <StorageMiniBar used={fileUsed} limit={fileLimit} />
                        {sub.override_file_storage_bytes && (
                          <p className="text-[10px] text-purple-600 dark:text-purple-400 mt-0.5">Override active</p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(sub.status)}
                      {sub.status === 'locked' && sub.lock_reason && (
                        <p className="text-xs text-red-500 dark:text-red-400 mt-1">
                          Reason: {sub.lock_reason.replace(/_/g, ' ')}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-gray-600 dark:text-gray-400">
                        {sub.status === 'trial' && sub.trial_ends_at
                          ? new Date(sub.trial_ends_at).toLocaleDateString()
                          : sub.current_period_end
                          ? new Date(sub.current_period_end).toLocaleDateString()
                          : '-'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openOverrideModal(sub)}
                          className="p-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded"
                          title="Storage Override"
                        >
                          <Settings className="w-4 h-4" />
                        </button>
                        {sub.pricing_tier?.efris_enabled && (
                          <button
                            onClick={() => openEfrisModal(sub)}
                            className="p-2 text-green-600 dark:text-green-400 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 rounded"
                            title="Configure EFRIS"
                          >
                            <Shield className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => sub.status === 'locked' ? unlockSubscription(sub.id) : lockSubscription(sub.id)}
                          className={`p-2 rounded ${
                            sub.status === 'locked'
                              ? 'text-green-600 dark:text-green-400 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20'
                              : 'text-red-600 dark:text-red-400 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20'
                          }`}
                          title={sub.status === 'locked' ? 'Unlock Company' : 'Lock Company'}
                        >
                          {sub.status === 'locked' ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => openPeriodModal(sub)}
                          className="p-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                          title="Manage Period"
                        >
                          <CalendarClock className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Storage Override Modal */}
        {overrideModal && (
          <div
            className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50"
            onClick={() => setOverrideModal(null)}
          >
            <div
              className="bg-white dark:bg-gray-800 rounded-md p-6 max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Storage Override</h3>
                <button
                  onClick={() => setOverrideModal(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6">
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Override storage limits for <strong>{overrideModal.tenant?.name}</strong>.
                  Leave blank to use the plan defaults.
                </p>
                {overrideModal.pricing_tier && (
                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-2">
                    Plan defaults: DB {overrideModal.pricing_tier.max_database_bytes ? formatBytes(overrideModal.pricing_tier.max_database_bytes) : 'Unlimited'} / Files {overrideModal.pricing_tier.max_file_storage_bytes ? formatBytes(overrideModal.pricing_tier.max_file_storage_bytes) : 'Unlimited'}
                  </p>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    <Database className="w-4 h-4 inline mr-1" />
                    Database Storage Override (GB)
                  </label>
                  <InputNumber
                    value={overrideData.dbGB}
                    onChange={(value) => setOverrideData({ ...overrideData, dbGB: value?.toString() || '' })}
                    placeholder="Leave blank for plan default"
                    className="w-full sys-control-input-number"
                    step="0.1"
                    size="large"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    <HardDrive className="w-4 h-4 inline mr-1" />
                    File Storage Override (GB)
                  </label>
                  <InputNumber
                    value={overrideData.fileGB}
                    onChange={(value) => setOverrideData({ ...overrideData, fileGB: value?.toString() || '' })}
                    placeholder="Leave blank for plan default"
                    className="w-full sys-control-input-number"
                    step="0.1"
                    size="large"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={saveOverride}
                  disabled={savingOverride}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded hover:bg-gray-800 disabled:opacity-50 font-medium"
                >
                  {savingOverride ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save Override
                </button>
                <button
                  onClick={() => setOverrideModal(null)}
                  className="px-4 py-2.5 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Manage Period Modal */}
        {periodModal && (
          <div
            className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50"
            onClick={() => setPeriodModal(null)}
          >
            <div
              className="bg-white dark:bg-gray-800 rounded-md p-6 max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Manage Period</h3>
                <button
                  onClick={() => setPeriodModal(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6">
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Adjust the subscription period for <strong>{periodModal.tenant?.name}</strong>.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mode</label>
                  <Select
                    value={periodMode}
                    onChange={(value) => setPeriodMode(value as 'adjust' | 'exact')}
                    options={[
                      { value: 'adjust', label: 'Add Months' },
                      { value: 'exact', label: 'Set Exact Date' },
                    ]}
                    className="w-full sys-control-select"
                  />
                </div>

                {periodMode === 'adjust' ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Months to Add</label>
                    <InputNumber
                      value={periodMonths}
                      onChange={(value) => setPeriodMonths(value || 1)}
                      className="w-full sys-control-input-number"
                      min={-12}
                      max={60}
                      size="large"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">End Date</label>
                    <DatePicker
                      value={periodDate ? dayjs(periodDate) : null}
                      onChange={(date) => setPeriodDate(date ? date.format('YYYY-MM-DD') : '')}
                      className="w-full sys-control-date-picker"
                      size="large"
                      format="YYYY-MM-DD"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Reason</label>
                  <Input.TextArea
                    value={periodReason}
                    onChange={(e) => setPeriodReason(e.target.value)}
                    className="sys-control-textarea"
                    rows={3}
                    placeholder="Reason for period adjustment..."
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={savePeriod}
                  disabled={savingPeriod}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded hover:bg-gray-800 disabled:opacity-50 font-medium"
                >
                  {savingPeriod ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save Period
                </button>
                <button
                  onClick={() => setPeriodModal(null)}
                  className="px-4 py-2.5 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* EFRIS Configuration Modal */}
        <Modal
          title="Configure EFRIS"
          open={!!efrisModal}
          onCancel={() => setEfrisModal(null)}
          footer={[
            <Button key="cancel" onClick={() => setEfrisModal(null)}>
              Cancel
            </Button>,
            <Button
              key="save"
              type="primary"
              onClick={saveEfrisConfig}
              loading={savingEfris}
              icon={<Save className="w-4 h-4" />}
            >
              Save Configuration
            </Button>,
          ]}
          width={600}
        >
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Configure EFRIS integration for <strong>{efrisModal?.tenant?.name}</strong>.
            </p>
            {efrisModal && !efrisModal.pricing_tier?.efris_enabled && (
              <div className="mt-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded">
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  This tenant's pricing tier ({efrisModal.pricing_tier?.display_name || efrisModal.pricing_tier?.name}) does not support EFRIS.
                </p>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Enable EFRIS</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Turn on EFRIS integration for this tenant
                </p>
              </div>
              <Switch
                checked={efrisForm.efrisEnabled}
                onChange={(checked) => setEfrisForm({ ...efrisForm, efrisEnabled: checked })}
                disabled={efrisModal?.pricing_tier?.efris_enabled === false}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                EFRIS TIN
              </label>
              <Input
                value={efrisForm.efrisTin}
                onChange={(e) => setEfrisForm({ ...efrisForm, efrisTin: e.target.value })}
                placeholder="UG1234567890"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Format: UG followed by 10 digits
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                API Token
              </label>
              <Input.Password
                value={efrisForm.efrisToken}
                onChange={(e) => setEfrisForm({ ...efrisForm, efrisToken: e.target.value })}
                placeholder="Enter API token"
                visibilityToggle={{
                  visible: showEfrisToken,
                  onVisibleChange: setShowEfrisToken,
                }}
              />
            </div>
          </div>
        </Modal>
      </div>
    </AdminLayout>
  )
}

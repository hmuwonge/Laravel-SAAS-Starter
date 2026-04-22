import { router } from '@inertiajs/react'
import { Select, Input, InputNumber, Switch } from '@/components/ui/select'; import { Input } from '@/components/ui/input'; import { Button } from '@/components/ui/button'; import { Switch } from '@/components/ui/switch'; import { DatePicker } from '@/components/ui/date-picker'
import { Plus, Edit2, Save, X, Database, HardDrive, Users, Loader2, Shield } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/components/AdminLayout'
import { formatCurrencyWithSymbol } from '@/components/utils/currency'

interface Props {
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

export default function PricingPage({ pricingTiers }: Props) {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [createForm, setCreateForm] = useState({
    name: '', display_name: '', price_monthly: '', price_yearly: '',
    max_database_bytes: '', max_file_storage_bytes: '', max_users: '',
    sort_order: 0, efrisEnabled: false,
  })
  const [editForm, setEditForm] = useState<any>({})

  const createTier = () => {
    if (!createForm.name || !createForm.display_name) {
      alert('Name and display name are required')

      return
    }

    setSaving(true)
    router.post('/admin/pricing', {
      ...createForm,
      price_monthly: createForm.price_monthly ? parseFloat(createForm.price_monthly) : null,
      price_yearly: createForm.price_yearly ? parseFloat(createForm.price_yearly) : (createForm.price_monthly ? parseFloat(createForm.price_monthly) * 10 : null),
      max_database_bytes: createForm.max_database_bytes ? Math.round(parseFloat(createForm.max_database_bytes) * 1024 * 1024 * 1024) : null,
      max_file_storage_bytes: createForm.max_file_storage_bytes ? Math.round(parseFloat(createForm.max_file_storage_bytes) * 1024 * 1024 * 1024) : null,
      max_users: createForm.max_users ? parseInt(createForm.max_users) : null,
      efrisEnabled: createForm.efrisEnabled,
    }, {
      onSuccess: () => {
        setSaving(false)
        setShowForm(false)
        setCreateForm({ name: '', display_name: '', price_monthly: '', price_yearly: '', max_database_bytes: '', max_file_storage_bytes: '', max_users: '', sort_order: 0, efrisEnabled: false })
      },
      onError: () => setSaving(false),
    })
  }

  const startEdit = (tier: any) => {
    setEditingId(tier.id)
    setEditForm({
      display_name: tier.display_name,
      price_monthly: tier.price_monthly ?? '',
      price_yearly: tier.price_yearly ?? '',
      max_database_bytes: tier.max_database_bytes ? (tier.max_database_bytes / (1024 * 1024 * 1024)).toFixed(2).replace(/\.?0+$/, '') : '',
      max_file_storage_bytes: tier.max_file_storage_bytes ? (tier.max_file_storage_bytes / (1024 * 1024 * 1024)).toFixed(2).replace(/\.?0+$/, '') : '',
      max_users: tier.max_users ?? '',
      is_active: tier.is_active,
      efrisEnabled: tier.efris_enabled ?? false,
    })
  }

  const cancelEditing = () => {
    setEditingId(null)
    setEditForm({})
  }

  const saveEdit = (id: string) => {
    setSaving(true)
    router.patch(`/admin/pricing/${id}`, {
      display_name: editForm.display_name,
      price_monthly: editForm.price_monthly ? parseFloat(editForm.price_monthly) : null,
      price_yearly: editForm.price_yearly ? parseFloat(editForm.price_yearly) : null,
      max_database_bytes: editForm.max_database_bytes ? Math.round(parseFloat(editForm.max_database_bytes) * 1024 * 1024 * 1024) : null,
      max_file_storage_bytes: editForm.max_file_storage_bytes ? Math.round(parseFloat(editForm.max_file_storage_bytes) * 1024 * 1024 * 1024) : null,
      max_users: editForm.max_users ? parseInt(editForm.max_users) : null,
      is_active: editForm.is_active,
      efrisEnabled: editForm.efrisEnabled,
    }, {
      onSuccess: () => {
        setSaving(false)
        setEditingId(null)
        setEditForm({})
      },
      onError: () => setSaving(false),
    })
  }

  const toggleActive = (id: string, current: boolean) => {
    router.patch(`/admin/pricing/${id}`, { is_active: !current })
  }

  return (
    <AdminLayout title="Pricing Tiers" currentPage="pricing">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              Pricing Tiers
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Manage subscription plans and storage limits (all prices in LKR)</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Tier
          </button>
        </div>

        {/* Create Form */}
        {showForm && (
          <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Create New Pricing Tier</h3>
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Internal Name *
                </label>
                <Input
                  value={createForm.name}
                  onChange={(e) => setCreateForm({ ...createForm, name: e.target.value.toLowerCase().replace(/\s/g, '_') })}
                  placeholder="e.g., starter"
                  className="sys-control-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Display Name *
                </label>
                <Input
                  value={createForm.display_name}
                  onChange={(e) => setCreateForm({ ...createForm, display_name: e.target.value })}
                  placeholder="e.g., Starter Plan"
                  className="sys-control-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Sort Order
                </label>
                <InputNumber
                  value={createForm.sort_order}
                  onChange={(value) => setCreateForm({ ...createForm, sort_order: value || 0 })}
                  className="w-full sys-control-input-number"
                />
              </div>
              <div />
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Monthly Price (LKR)
                </label>
                <InputNumber
                  value={createForm.price_monthly ? parseFloat(createForm.price_monthly) : undefined}
                  onChange={(value) => setCreateForm({ ...createForm, price_monthly: value?.toString() || '' })}
                  placeholder="Leave blank for custom"
                  className="w-full sys-control-input-number"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Yearly Price (LKR)
                </label>
                <InputNumber
                  value={createForm.price_yearly ? parseFloat(createForm.price_yearly) : undefined}
                  onChange={(value) => setCreateForm({ ...createForm, price_yearly: value?.toString() || '' })}
                  placeholder="Auto or blank for custom"
                  className="w-full sys-control-input-number"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  DB Storage (GB)
                </label>
                <InputNumber
                  value={createForm.max_database_bytes ? parseFloat(createForm.max_database_bytes) : undefined}
                  onChange={(value) => setCreateForm({ ...createForm, max_database_bytes: value?.toString() || '' })}
                  placeholder="e.g., 3"
                  className="w-full sys-control-input-number"
                  step="0.1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  File Storage (GB)
                </label>
                <InputNumber
                  value={createForm.max_file_storage_bytes ? parseFloat(createForm.max_file_storage_bytes) : undefined}
                  onChange={(value) => setCreateForm({ ...createForm, max_file_storage_bytes: value?.toString() || '' })}
                  placeholder="e.g., 2"
                  className="w-full sys-control-input-number"
                  step="0.1"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Max Users
                </label>
                <InputNumber
                  value={createForm.max_users ? parseInt(createForm.max_users) : undefined}
                  onChange={(value) => setCreateForm({ ...createForm, max_users: value?.toString() || '' })}
                  placeholder="Leave blank for unlimited"
                  className="w-full sys-control-input-number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Enable EFRIS
                </label>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={createForm.efrisEnabled}
                    onChange={(checked) => setCreateForm({ ...createForm, efrisEnabled: checked })}
                  />
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Allow EFRIS integration for this tier
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={createTier}
                disabled={saving}
                className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 disabled:opacity-50"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                Create Tier
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Tiers Table */}
        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Plan
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Monthly (LKR)
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Yearly (LKR)
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  DB Storage
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  File Storage
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Max Users
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  EFRIS
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Subscribers
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Status
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {pricingTiers.map((tier: any) => (
                <tr key={tier.id} className={`hover:bg-gray-50 dark:hover:bg-gray-700 ${!tier.is_active ? 'opacity-50' : ''}`}>
                  {editingId === tier.id ? (
                    // Edit Mode
                    <>
                      <td className="px-6 py-4">
                        <Input
                          value={editForm.display_name || ''}
                          onChange={(e) => setEditForm({ ...editForm, display_name: e.target.value })}
                          className="sys-control-input"
                          size="small"
                        />
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{tier.name}</p>
                      </td>
                      <td className="px-6 py-4">
                        <InputNumber
                          value={editForm.price_monthly ?? undefined}
                          onChange={(value) => setEditForm({ ...editForm, price_monthly: value?.toString() || '' })}
                          className="sys-control-input-number"
                          step="0.01"
                          size="small"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <InputNumber
                          value={editForm.price_yearly ?? undefined}
                          onChange={(value) => setEditForm({ ...editForm, price_yearly: value?.toString() || '' })}
                          className="sys-control-input-number"
                          step="0.01"
                          size="small"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <InputNumber
                            value={editForm.max_database_bytes ?? undefined}
                            onChange={(value) => setEditForm({ ...editForm, max_database_bytes: value?.toString() || '' })}
                            placeholder="GB"
                            className="sys-control-input-number"
                            step="0.1"
                            size="small"
                          />
                          <span className="text-xs text-gray-500 dark:text-gray-400">GB</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <InputNumber
                            value={editForm.max_file_storage_bytes ?? undefined}
                            onChange={(value) => setEditForm({ ...editForm, max_file_storage_bytes: value?.toString() || '' })}
                            placeholder="GB"
                            className="sys-control-input-number"
                            step="0.1"
                            size="small"
                          />
                          <span className="text-xs text-gray-500 dark:text-gray-400">GB</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <InputNumber
                          value={editForm.max_users ?? undefined}
                          onChange={(value) => setEditForm({ ...editForm, max_users: value?.toString() || '' })}
                          placeholder="Users"
                          className="sys-control-input-number"
                          size="small"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <Switch
                          checked={editForm.efrisEnabled}
                          onChange={(checked) => setEditForm({ ...editForm, efrisEnabled: checked })}
                          size="small"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900 dark:text-white font-medium">{tier.subscriptions_count ?? 0}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Select
                          value={editForm.is_active ? 'active' : 'inactive'}
                          onChange={(value) => setEditForm({ ...editForm, is_active: value === 'active' })}
                          options={[
                            { value: 'active', label: 'Active' },
                            { value: 'inactive', label: 'Inactive' },
                          ]}
                          className="w-32 sys-control-select"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => saveEdit(tier.id)}
                            disabled={saving}
                            className="p-1.5 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded"
                          >
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                          </button>
                          <button
                            onClick={cancelEditing}
                            className="p-1.5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </>
                  ) : (
                    // View Mode
                    <>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{tier.display_name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{tier.name}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-gray-900 dark:text-white font-medium">
                          {tier.price_monthly != null ? formatCurrencyWithSymbol(tier.price_monthly, 'LKR') : <span className="text-amber-600 italic">Custom</span>}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-gray-900 dark:text-white font-medium">
                          {tier.price_yearly != null ? formatCurrencyWithSymbol(tier.price_yearly, 'LKR') : <span className="text-amber-600 italic">Custom</span>}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <Database className="w-4 h-4 text-purple-500" />
                          <span className="text-gray-900 dark:text-white font-medium">
                            {tier.max_database_bytes ? formatBytes(tier.max_database_bytes) : 'Unlimited'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <HardDrive className="w-4 h-4 text-green-500" />
                          <span className="text-gray-900 dark:text-white font-medium">
                            {tier.max_file_storage_bytes ? formatBytes(tier.max_file_storage_bytes) : 'Unlimited'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900 dark:text-white font-medium">{tier.max_users ?? 'Unlimited'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <Shield className={`w-4 h-4 ${tier.efris_enabled ? 'text-green-500' : 'text-gray-400'}`} />
                          <span className={`font-medium ${tier.efris_enabled ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>
                            {tier.efris_enabled ? 'Enabled' : 'Disabled'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-900 dark:text-white font-medium">{tier.subscriptions_count ?? 0}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                          tier.is_active
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                        }`}>
                          {tier.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => startEdit(tier)}
                            className="p-1.5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => toggleActive(tier.id, tier.is_active)}
                            disabled={saving}
                            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                              tier.is_active
                                ? 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                                : 'bg-green-100 text-green-700 hover:bg-green-200'
                            }`}
                          >
                            {tier.is_active ? 'Deactivate' : 'Activate'}
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  )
}

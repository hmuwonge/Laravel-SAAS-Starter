import { router } from '@inertiajs/react'
import { Select, Input, DatePicker } from '@/components/ui/select'; import { Input } from '@/components/ui/input'; import { Button } from '@/components/ui/button'; import { Switch } from '@/components/ui/switch'; import { DatePicker } from '@/components/ui/date-picker'
import dayjs from 'dayjs'
import { Clock, Filter, Search, Users, Building2, Calendar, Activity as ActivityIcon } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/components/AdminLayout'

interface Activity {
  id: string
  user_id: string
  tenant_id: string
  action: string
  entity_type: string
  entity_id: string
  description: string
  metadata: Record<string, any> | null
  ip_address: string | null
  user_agent: string | null
  created_at: string
  user?: {
    id: string
    email: string
    full_name: string
  }
  tenant?: {
    id: string
    name: string
    slug: string
  }
}

interface User {
  id: string
  email: string
  full_name: string
}

interface Tenant {
  id: string
  name: string
  slug: string
}

interface Props {
  activities: {
    data: Activity[]
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
  users: User[]
  tenants: Tenant[]
  filters: {
    user_id?: string
    tenant_id?: string
    action?: string
    entity_type?: string
    date_from?: string
    date_to?: string
    search?: string
  }
}

export default function ActivityPage({ activities, users, tenants, filters }: Props) {
  const [searchTerm, setSearchTerm] = useState(filters.search || '')
  const [showFilters, setShowFilters] = useState(false)
  const [localFilters, setLocalFilters] = useState({
    user_id: filters.user_id || '',
    tenant_id: filters.tenant_id || '',
    action: filters.action || '',
    entity_type: filters.entity_type || '',
    date_from: filters.date_from || '',
    date_to: filters.date_to || '',
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    applyFilters({ search: searchTerm })
  }

  const applyFilters = (additionalFilters: Record<string, string> = {}) => {
    const params: Record<string, string> = {}

    if (searchTerm) {
params.search = searchTerm
}

    if (localFilters.user_id) {
params.user_id = localFilters.user_id
}

    if (localFilters.tenant_id) {
params.tenant_id = localFilters.tenant_id
}

    if (localFilters.action) {
params.action = localFilters.action
}

    if (localFilters.entity_type) {
params.entity_type = localFilters.entity_type
}

    if (localFilters.date_from) {
params.date_from = localFilters.date_from
}

    if (localFilters.date_to) {
params.date_to = localFilters.date_to
}

    Object.assign(params, additionalFilters)

    router.get('/admin/activity', params, {
      preserveState: true,
      preserveScroll: true,
      replace: true,
    })
  }

  const clearFilters = () => {
    setSearchTerm('')
    setLocalFilters({
      user_id: '',
      tenant_id: '',
      action: '',
      entity_type: '',
      date_from: '',
      date_to: '',
    })
    router.get('/admin/activity', {}, {
      preserveState: true,
      preserveScroll: true,
      replace: true,
    })
  }

  const paginate = (page: number) => {
    const params = new URLSearchParams(window.location.search)
    params.set('page', page.toString())
    router.get(`/admin/activity?${params.toString()}`, {}, {
      preserveState: true,
      preserveScroll: true,
      replace: true,
    })
  }

  const formatDateTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleString()
  }

  const getEntityIcon = (entityType: string) => {
    switch (entityType) {
      case 'sale':
        return '💰'
      case 'customer':
        return '👤'
      case 'product':
        return '📦'
      case 'user':
        return '👥'
      case 'subscription':
        return '🔄'
      case 'payment':
        return '💳'
      default:
        return '📝'
    }
  }

  const hasActiveFilters = searchTerm || localFilters.user_id || localFilters.tenant_id ||
    localFilters.action || localFilters.entity_type || localFilters.date_from || localFilters.date_to

  return (
    <AdminLayout title="Activity Log" currentPage="activity">
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <ActivityIcon className="w-6 h-6" />
            Activity Log
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Monitor all user actions across the system
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-4">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="flex-1">
              <Input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search activities..."
                prefix={<Search className="w-4 h-4 text-gray-400" />}
                size="large"
                className="sys-control-input"
                onPressEnter={handleSearch}
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="px-4 py-2 border border-red-300 dark:border-red-600 text-red-600 dark:text-red-400 rounded hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                Clear
              </button>
            )}
          </form>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-5">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Filters</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  User
                </label>
                <Select
                  value={localFilters.user_id}
                  onChange={(value) => setLocalFilters({ ...localFilters, user_id: value })}
                  options={[
                    { value: '', label: 'All Users' },
                    ...users.map((user) => ({ value: user.id, label: user.full_name || user.email })),
                  ]}
                  className="sys-control-select"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Tenant
                </label>
                <Select
                  value={localFilters.tenant_id}
                  onChange={(value) => setLocalFilters({ ...localFilters, tenant_id: value })}
                  options={[
                    { value: '', label: 'All Tenants' },
                    ...tenants.map((tenant) => ({ value: tenant.id, label: tenant.name })),
                  ]}
                  className="sys-control-select"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Entity Type
                </label>
                <Select
                  value={localFilters.entity_type}
                  onChange={(value) => setLocalFilters({ ...localFilters, entity_type: value })}
                  options={[
                    { value: '', label: 'All Types' },
                    { value: 'sale', label: 'Sale' },
                    { value: 'customer', label: 'Customer' },
                    { value: 'product', label: 'Product' },
                    { value: 'user', label: 'User' },
                    { value: 'subscription', label: 'Subscription' },
                    { value: 'payment', label: 'Payment' },
                    { value: 'invoice', label: 'Invoice' },
                    { value: 'purchase_order', label: 'Purchase Order' },
                  ]}
                  className="sys-control-select"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Date From
                </label>
                <DatePicker
                  value={localFilters.date_from ? dayjs(localFilters.date_from) : null}
                  onChange={(date) => setLocalFilters({ ...localFilters, date_from: date ? date.format('YYYY-MM-DD') : '' })}
                  className="w-full sys-control-date-picker"
                  size="large"
                  format="YYYY-MM-DD"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Date To
                </label>
                <DatePicker
                  value={localFilters.date_to ? dayjs(localFilters.date_to) : null}
                  onChange={(date) => setLocalFilters({ ...localFilters, date_to: date ? date.format('YYYY-MM-DD') : '' })}
                  className="w-full sys-control-date-picker"
                  size="large"
                  format="YYYY-MM-DD"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => applyFilters()}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Activity List */}
        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 dark:text-white">
              Recent Activities
            </h2>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {activities.total} total entries
            </span>
          </div>

          {activities.data.length === 0 ? (
            <div className="p-12 text-center text-gray-500 dark:text-gray-400">
              <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-lg font-medium">No activities found</p>
              <p className="text-sm mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {activities.data.map((activity) => (
                <div key={activity.id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="text-2xl flex-shrink-0">
                      {getEntityIcon(activity.entity_type)}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {activity.action}
                          </p>
                          {activity.description && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                              {activity.description}
                            </p>
                          )}
                        </div>
                        <div className="flex-shrink-0 text-right">
                          <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatDateTime(activity.created_at)}
                          </p>
                        </div>
                      </div>

                      {/* Metadata */}
                      <div className="flex flex-wrap gap-2 mt-2 text-xs">
                        {activity.user && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded">
                            <Users className="w-3 h-3" />
                            {activity.user.full_name || activity.user.email}
                          </span>
                        )}
                        {activity.tenant && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded">
                            <Building2 className="w-3 h-3" />
                            {activity.tenant.name}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
                          {getEntityIcon(activity.entity_type)}
                          {activity.entity_type}
                        </span>
                        {activity.ip_address && (
                          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
                            IP: {activity.ip_address}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {activities.last_page > 1 && (
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Page {activities.current_page} of {activities.last_page}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => paginate(activities.current_page - 1)}
                  disabled={activities.current_page === 1}
                  className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-gray-300"
                >
                  Previous
                </button>
                <button
                  onClick={() => paginate(activities.current_page + 1)}
                  disabled={activities.current_page === activities.last_page}
                  className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-gray-300"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

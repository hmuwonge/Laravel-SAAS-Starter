import { router } from '@inertiajs/react'
import { Select } from '@/components/ui/select'; import { Input } from '@/components/ui/input'; import { Button } from '@/components/ui/button'; import { Switch } from '@/components/ui/switch'; import { DatePicker } from '@/components/ui/date-picker'
import { ChevronDown, ChevronRight, Shield, Clock, User, FileText, Globe } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/components/AdminLayout'

interface Props {
  logs: { data: any[]; links: any[] }
  filters: any
  stats: { total: number; today: number; thisWeek: number }
  actions: string[]
  resources: string[]
  admins: any[]
}

export default function AuditLogsPage({ logs, stats, actions, resources, admins }: Props) {
  const [filters, setFilters] = useState({
    action: '',
    resource: '',
    days: '',
  })
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const applyFilters = () => {
    const params = new URLSearchParams()

    if (filters.action) {
params.set('action', filters.action)
}

    if (filters.resource) {
params.set('resource', filters.resource)
}

    if (filters.days) {
params.set('days', filters.days)
}

    const query = params.toString()
    router.get(`/admin/audit-logs${query ? `?${query}` : ''}`, { preserveState: true })
  }

  const getActionColor = (action: string) => {
    const colors: Record<string, string> = {
      login: 'bg-blue-100 text-blue-700',
      logout: 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300',
      view: 'bg-purple-100 text-purple-700',
      create: 'bg-green-100 text-green-700',
      update: 'bg-yellow-100 text-yellow-700',
      delete: 'bg-red-100 text-red-700',
      approve: 'bg-emerald-100 text-emerald-700',
      reject: 'bg-orange-100 text-orange-700',
      extend: 'bg-cyan-100 text-cyan-700',
    }

    return colors[action.toLowerCase()] || 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
  }

  return (
    <AdminLayout title="Audit Logs" currentPage="audit-logs">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Shield className="w-6 h-6" />
              Audit Logs
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Track all admin actions and changes</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-md p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Logs</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-md p-4 border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-600 dark:text-blue-400">Today</p>
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{stats.today}</p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-md p-4 border border-purple-200 dark:border-purple-800">
            <p className="text-sm text-purple-600 dark:text-purple-400">This Week</p>
            <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">{stats.thisWeek}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 bg-white dark:bg-gray-800 p-4 rounded-md shadow-sm border border-gray-200 dark:border-gray-700">
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Action</label>
            <Select
              value={filters.action}
              onChange={(value) => setFilters({ ...filters, action: value })}
              options={[
                { value: '', label: 'All Actions' },
                ...actions.map((action) => ({ value: action, label: action })),
              ]}
              className="min-w-[150px] sys-control-select"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Resource</label>
            <Select
              value={filters.resource}
              onChange={(value) => setFilters({ ...filters, resource: value })}
              options={[
                { value: '', label: 'All Resources' },
                ...resources.map((resource) => ({ value: resource, label: resource })),
              ]}
              className="min-w-[150px] sys-control-select"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Time Period</label>
            <Select
              value={filters.days}
              onChange={(value) => setFilters({ ...filters, days: value })}
              options={[
                { value: '', label: 'All Time' },
                { value: '1', label: 'Last 24 hours' },
                { value: '7', label: 'Last 7 days' },
                { value: '30', label: 'Last 30 days' },
                { value: '90', label: 'Last 90 days' },
              ]}
              className="min-w-[150px] sys-control-select"
            />
          </div>
          <div className="flex items-end">
            <button onClick={applyFilters} className="px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 text-sm">Apply Filters</button>
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                    Time
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                    Admin
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                    Action
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                    Resource
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                    Details
                  </th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                    IP Address
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {logs.data.map((log: any) => (
                  <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Clock className="w-4 h-4 text-gray-400" />
                        {new Date(log.created_at).toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {log.admin?.email || 'System'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${getActionColor(log.action)}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-900 dark:text-white">{log.resource}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}
                        className="flex items-center gap-1 text-sm text-purple-600 dark:text-purple-400 hover:underline"
                      >
                        {expandedId === log.id ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                        {log.details ? 'View' : 'None'}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <Globe className="w-4 h-4 text-gray-400" />
                        {log.ip_address || 'Unknown'}
                      </div>
                    </td>
                  </tr>
                ))}

                {/* Expanded Details Row */}
                {logs.data.map((log: any) => (
                  expandedId === log.id && log.details && (
                    <tr key={`${log.id}-details`} className="bg-gray-50 dark:bg-gray-700/50">
                      <td colSpan={6} className="px-6 py-4">
                        <p className="text-xs font-medium mb-2">Action Details:</p>
                        <pre className="text-xs bg-gray-50 dark:bg-gray-700/50 p-2 rounded mt-1 overflow-x-auto max-w-md">
                          {JSON.stringify(log.details, null, 2)}
                        </pre>
                        {log.user_agent && (
                          <div className="mt-2">
                            <p className="text-xs font-medium mb-1">User Agent:</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{log.user_agent}</p>
                          </div>
                        )}
                      </td>
                    </tr>
                  )
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {logs.last_page > 1 && (
          <div className="flex justify-center gap-2">
            {logs.links.map((link: any, i: number) => (
              <button
                key={i}
                disabled={!link.url}
                onClick={() => {
                  const url = new URL(link.url)
                  const page = url.searchParams.get('page')
                  const params = new URLSearchParams()

                  if (filters.action) {
params.set('action', filters.action)
}

                  if (filters.resource) {
params.set('resource', filters.resource)
}

                  if (filters.days) {
params.set('days', filters.days)
}

                  if (page) {
params.set('page', page)
}

                  const query = params.toString()
                  router.get(`/admin/audit-logs${query ? `?${query}` : ''}`, { preserveState: true })
                }}
                className={`px-3 py-1 rounded ${link.active ? 'bg-purple-600 text-white' : 'bg-white dark:bg-gray-800 border'}`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

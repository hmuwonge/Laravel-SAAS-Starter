import { router } from '@inertiajs/react'
import { Select, Input } from '@/components/ui/select'; import { Input } from '@/components/ui/input'; import { Button } from '@/components/ui/button'; import { Switch } from '@/components/ui/switch'; import { DatePicker } from '@/components/ui/date-picker'
import { AlertTriangle, ChevronDown, ChevronRight, AlertCircle, Clock, Monitor, Bug, Globe, Building2, Sparkles, User, Hash, MessageSquare, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/components/AdminLayout'

interface Props {
  errors: { data: any[]; links: any[]; current_page: number; last_page: number }
  filters: any
  stats: { today: number; unresolved: number; userReports: number; system: number }
  tenants: any[]
}

const levelConfig = {
  error: { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20', label: 'Error' },
  warning: { icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20', label: 'Warning' },
  info: { icon: AlertTriangle, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', label: 'Info' },
}

const sourceConfig: Record<string, { icon: typeof Monitor; color: string; bg: string; label: string }> = {
  system: { icon: Monitor, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/30', label: 'System' },
  user_report: { icon: Bug, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30', label: 'User Report' },
  frontend: { icon: Globe, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100 dark:bg-orange-900/30', label: 'Frontend' },
}

const resolutionOptions = [
  { value: 'open', label: 'Open', color: 'text-red-600 bg-red-50 dark:bg-red-900/20' },
  { value: 'investigating', label: 'Investigating', color: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20' },
  { value: 'resolved', label: 'Resolved', color: 'text-green-600 bg-green-50 dark:bg-green-900/20' },
  { value: 'wont_fix', label: "Won't Fix", color: 'text-gray-600 bg-gray-50 dark:bg-gray-900/20' },
]

function formatRelative(dateStr: string): string {
  const d = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - d.getTime()
  const mins = Math.floor(diff / 60000)

  if (mins < 1) {
return 'Just now'
}

  if (mins < 60) {
return `${mins}m ago`
}

  const hours = Math.floor(mins / 60)

  if (hours < 24) {
return `${hours}h ago`
}

  const days = Math.floor(hours / 24)

  return `${days}d ago`
}

export default function ErrorLogsPage({ errors, stats, tenants }: Props) {
  const [filters, setFilters] = useState({
    level: '',
    source: '',
    resolution_status: '',
    tenant_id: '',
  })
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [editingNotes, setEditingNotes] = useState<string | null>(null)
  const [notesText, setNotesText] = useState('')

  const applyFilters = () => {
    const params = new URLSearchParams()

    if (filters.level) {
params.set('level', filters.level)
}

    if (filters.source) {
params.set('source', filters.source)
}

    if (filters.resolution_status) {
params.set('resolution_status', filters.resolution_status)
}

    if (filters.tenant_id) {
params.set('tenant_id', filters.tenant_id)
}

    const query = params.toString()
    router.get(`/admin/error-logs${query ? `?${query}` : ''}`, { preserveState: true })
  }

  const updateStatus = (id: string, status: string) => {
    router.patch(`/admin/error-logs/${id}/status`, { resolution_status: status })
  }

  const saveNotes = (id: string) => {
    router.patch(`/admin/error-logs/${id}/notes`, { resolution_notes: notesText })
    setEditingNotes(null)
    setNotesText('')
  }

  return (
    <AdminLayout title="Error Logs" currentPage="error-logs">
      <div className="space-y-4">
        {/* Page Header */}
        <div className="flex items-center gap-2">
          <AlertCircle size={22} className="text-red-500" />
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Error Logs (All Tenants & System)</h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 p-3">
            <p className="text-xs text-gray-500 dark:text-gray-400">Errors (24h)</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.today}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 p-3">
            <p className="text-xs text-gray-500 dark:text-gray-400">Unresolved</p>
            <p className="text-2xl font-bold text-red-600">{stats.unresolved}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 p-3">
            <p className="text-xs text-gray-500 dark:text-gray-400">User Reports (open)</p>
            <p className="text-2xl font-bold text-blue-600">{stats.userReports}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 p-3">
            <p className="text-xs text-gray-500 dark:text-gray-400">System errors</p>
            <p className="text-2xl font-bold text-orange-600">{stats.system}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-gray-500 dark:text-gray-400">Level:</span>
            <Select
              value={filters.level}
              onChange={(value) => setFilters({ ...filters, level: value })}
              options={[
                { value: '', label: 'All' },
                { value: 'error', label: 'Errors' },
                { value: 'warning', label: 'Warnings' },
                { value: 'info', label: 'Info' },
              ]}
              className="w-[120px] sys-control-select"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-gray-500 dark:text-gray-400">Source:</span>
            <Select
              value={filters.source}
              onChange={(value) => setFilters({ ...filters, source: value })}
              options={[
                { value: '', label: 'All' },
                { value: 'system', label: 'System' },
                { value: 'user_report', label: 'User Report' },
                { value: 'frontend', label: 'Frontend' },
              ]}
              className="w-[140px] sys-control-select"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-gray-500 dark:text-gray-400">Status:</span>
            <Select
              value={filters.resolution_status}
              onChange={(value) => setFilters({ ...filters, resolution_status: value })}
              options={resolutionOptions.map((opt) => ({ value: opt.value, label: opt.label }))}
              className="w-[150px] sys-control-select"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-gray-500 dark:text-gray-400">Tenant:</span>
            <Select
              value={filters.tenant_id}
              onChange={(value) => setFilters({ ...filters, tenant_id: value })}
              options={[
                { value: '', label: 'All' },
                ...tenants.map((t: any) => ({ value: t.id, label: t.name })),
              ]}
              className="w-[150px] sys-control-select"
            />
          </div>
          <button onClick={applyFilters} className="px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 text-sm">Apply Filters</button>
        </div>

        {/* Error Logs */}
        <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700">
          {errors.data.length === 0 ? (
            <div className="p-8 text-center">
              <AlertCircle size={40} className="mx-auto text-red-400 mb-2" />
              <p className="text-gray-500 dark:text-gray-400">No errors found</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {errors.data.map((error: any) => {
                const config = levelConfig[error.level] || levelConfig.error
                const LevelIcon = config.icon
                const isExpanded = expandedId === error.id
                const src = sourceConfig[error.source || 'system'] || sourceConfig.system
                const SrcIcon = src.icon
                const status = error.resolution_status || 'open'
                const count = error.occurrence_count || 1
                const tenantLabel = error.tenant ? (error.tenant.name || error.tenant.slug || error.tenant.id) : 'System'

                return (
                  <div key={error.id} className={status === 'resolved' || status === 'wont_fix' ? 'opacity-60' : ''}>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : error.id)}
                      className="w-full flex items-start gap-3 p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <LevelIcon size={18} className={`mt-0.5 flex-shrink-0 ${config.color}`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {error.message.slice(0, 120)}{error.message.length > 120 ? '...' : ''}
                          </span>
                          <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded ${src.bg} ${src.color}`}>
                            <SrcIcon size={10} />
                            {src.label}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300" title="Tenant">
                            <Building2 size={10} />
                            {tenantLabel}
                          </span>
                          {count > 1 && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                              <Hash size={9} />
                              x{count}
                            </span>
                          )}
                          {status !== 'open' && (
                            <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${resolutionOptions.find((o) => o.value === status)?.color || ''}`}>
                              {resolutionOptions.find((o) => o.value === status)?.label || status}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs text-gray-500 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <Clock size={11} />
                            {formatRelative(error.created_at)}
                          </span>
                          {error.reported_by_user && (
                            <span className="flex items-center gap-1">
                              <User size={11} />
                              {error.reported_by_user}
                            </span>
                          )}
                        </div>
                      </div>
                      {isExpanded ? <ChevronDown size={16} className="text-gray-400 flex-shrink-0 mt-1" /> : <ChevronRight size={16} className="text-gray-400 flex-shrink-0 mt-1" />}
                    </button>

                    {isExpanded && (
                      <div className="px-4 pb-4 space-y-3 border-t border-gray-100 dark:border-gray-700 pt-3 ml-8">
                        {error.reported_page && (
                          <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                            <ExternalLink size={12} />
                            <span>Page: {error.reported_page}</span>
                          </div>
                        )}
                        {error.description && (
                          <div className="bg-blue-50 dark:bg-blue-900/20 rounded p-3 border border-blue-200 dark:border-blue-800">
                            <div className="flex items-center gap-1.5 mb-1">
                              <MessageSquare size={14} className="text-blue-500" />
                              <h4 className="text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase">Description</h4>
                            </div>
                            <p className="text-sm text-blue-900 dark:text-blue-200 whitespace-pre-wrap">{error.description}</p>
                          </div>
                        )}
                        <div>
                          <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">Error Message</h4>
                          <p className="text-sm text-gray-700 dark:text-gray-300 font-mono bg-gray-50 dark:bg-gray-900 rounded p-2 break-all">{error.message}</p>
                        </div>
                        {error.context && (
                          <div>
                            <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">Context</h4>
                            <pre className="text-xs text-gray-600 dark:text-gray-400 font-mono bg-gray-50 dark:bg-gray-900 rounded p-2 overflow-x-auto">
                              {JSON.stringify(error.context, null, 2)}
                            </pre>
                          </div>
                        )}
                        {error.stack_trace && (
                          <div>
                            <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">Stack Trace</h4>
                            <pre className="text-xs text-gray-600 dark:text-gray-400 font-mono bg-gray-50 dark:bg-gray-900 rounded p-2 overflow-x-auto max-h-48 overflow-y-auto whitespace-pre-wrap">
                              {error.stack_trace}
                            </pre>
                          </div>
                        )}
                        <div className="bg-gray-50 dark:bg-gray-900 rounded p-3 space-y-2">
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Status:</span>
                            <div className="flex gap-1">
                              {['open', 'investigating', 'resolved', 'wont_fix'].map((optStatus) => (
                                <button
                                  key={optStatus}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    updateStatus(error.id, optStatus)
                                  }}
                                  className={`px-2 py-0.5 text-xs rounded font-medium transition-colors capitalize ${
                                    status === optStatus
                                      ? resolutionOptions.find((o) => o.value === optStatus)?.color + ' ring-1 ring-current'
                                      : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800'
                                  }`}
                                >
                                  {optStatus.replace('_', ' ')}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Notes:</span>
                              {editingNotes !== error.id && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setEditingNotes(error.id)
                                    setNotesText(error.resolution_notes || '')
                                  }}
                                  className="text-xs text-blue-500 hover:text-blue-700"
                                >
                                  {error.resolution_notes ? 'Edit' : 'Add notes'}
                                </button>
                              )}
                            </div>
                            {editingNotes === error.id ? (
                              <div className="mt-1 space-y-1" onClick={(e) => e.stopPropagation()}>
                                <Input.TextArea
                                  value={notesText}
                                  onChange={(e) => setNotesText(e.target.value)}
                                  className="sys-control-textarea"
                                  rows={2}
                                  placeholder="Add resolution notes..."
                                />
                                <div className="flex gap-1">
                                  <button type="button" onClick={() => saveNotes(error.id)} className="px-2 py-0.5 text-xs bg-blue-600 text-white rounded hover:bg-blue-700">
                                    Save
                                  </button>
                                  <button type="button" onClick={() => setEditingNotes(null)} className="px-2 py-0.5 text-xs border rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : error.resolution_notes ? (
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{error.resolution_notes}</p>
                            ) : (
                              <p className="text-xs text-gray-400 mt-1 italic">No notes</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-400">
                          <span>Created: {new Date(error.created_at).toLocaleString()}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Pagination */}
        {errors.last_page > 1 && (
          <div className="flex justify-center gap-2">
            {errors.links.map((link: any, i: number) => (
              <button
                key={i}
                disabled={!link.url}
                onClick={() => {
                  const url = new URL(link.url)
                  const page = url.searchParams.get('page')
                  const params = new URLSearchParams()

                  if (filters.level) {
params.set('level', filters.level)
}

                  if (filters.source) {
params.set('source', filters.source)
}

                  if (filters.resolution_status) {
params.set('resolution_status', filters.resolution_status)
}

                  if (filters.tenant_id) {
params.set('tenant_id', filters.tenant_id)
}

                  if (page) {
params.set('page', page)
}

                  const query = params.toString()
                  router.get(`/admin/error-logs${query ? `?${query}` : ''}`, { preserveState: true })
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

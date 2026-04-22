import { router, Link } from '@inertiajs/react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, UserX, UserCheck, Loader2, Building2, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/layouts/admin-layout'
import { Head } from '@inertiajs/react'

interface Props {
  users: { data: any[]; links: any[] }
  filters: any
  stats: { totalUsers: number; activeUsers: number; superAdmins: number }
}

export default function UsersPage({ users, filters, stats }: Props) {
  const [search, setSearch] = useState(filters.search || '')
  const [showDeactivateModal, setShowDeactivateModal] = useState(false)
  const [deactivatingAccount, setDeactivatingAccount] = useState<{ id: string; name: string; email: string } | null>(null)
  const [deactivationReason, setDeactivationReason] = useState('')
  const [togglingActive, setTogglingActive] = useState<string | null>(null)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()

    if (search) {
params.set('search', search)
}

    router.get(`/admin/users?${params}`, { preserveState: true })
  }

  const handleDeactivateClick = (user: any) => {
    setDeactivatingAccount({ id: user.id, name: user.full_name, email: user.email })
    setDeactivationReason('')
    setShowDeactivateModal(true)
  }

  const toggleAccountActive = (accountId: string, activate: boolean) => {
    setTogglingActive(accountId)
    router.patch(`/admin/users/${accountId}/status`, {
      is_active: activate,
      deactivation_reason: !activate ? deactivationReason : null,
    }, {
      onSuccess: () => {
        setTogglingActive(null)
        setShowDeactivateModal(false)
        setDeactivatingAccount(null)
        setDeactivationReason('')
      },
      onError: () => setTogglingActive(null),
    })
  }

  const deleteUser = (id: string) => {
    if (confirm('Are you sure you want to delete this user? This cannot be undone.')) {
      router.delete(`/admin/users/${id}`)
    }
  }

  return (
    <AdminLayout>
      <Head title="Users" />
      <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6 lg:p-8">
        {/* Page Header */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Users</h2>
          <p className="text-sm text-muted-foreground">Manage user accounts</p>
        </div>

        {/* Search */}
        <div className="max-w-md">
          <form onSubmit={handleSearch} className="flex gap-2">
            <Input
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1"
            />
            <Button type="submit">Search</Button>
          </form>
        </div>

        {/* Users Table */}
        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  User
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Phone
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Companies
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Last Login
                </th>
                <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">
                  Registered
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
              {users.data.map((user: any) => (
                <tr key={user.id} className={`hover:bg-gray-50 dark:hover:bg-gray-700 ${user.is_active === false ? 'opacity-60' : ''}`}>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{user.full_name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-600 dark:text-gray-400">{user.phone || '-'}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                      <Building2 className="w-4 h-4" />
                      {user.tenants_count || 0}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-600 dark:text-gray-400">
                      {user.last_login_at
                        ? new Date(user.last_login_at).toLocaleDateString()
                        : 'Never'}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-600 dark:text-gray-400">
                      {new Date(user.created_at).toLocaleDateString()}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                        user.is_active !== false
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {user.is_active !== false ? 'Active' : 'Deactivated'}
                      </span>
                      {user.is_active === false && user.deactivation_reason && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-[150px] truncate flex items-center gap-1" title={user.deactivation_reason}>
                          <AlertCircle className="w-3 h-3 flex-shrink-0" />
                          {user.deactivation_reason}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {user.is_active !== false ? (
                      <button
                        onClick={() => handleDeactivateClick(user)}
                        disabled={togglingActive === user.id}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 rounded hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors disabled:opacity-50"
                      >
                        {togglingActive === user.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            <UserX className="w-4 h-4" />
                            Deactivate
                          </>
                        )}
                      </button>
                    ) : (
                      <button
                        onClick={() => toggleAccountActive(user.id, true)}
                        disabled={togglingActive === user.id}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 rounded hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors disabled:opacity-50"
                      >
                        {togglingActive === user.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            <UserCheck className="w-4 h-4" />
                            Activate
                          </>
                        )}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {users.last_page > 1 && (
          <div className="flex justify-center gap-2">
            {users.links.map((link: any, i: number) => (
              <button
                key={i}
                disabled={!link.url}
                onClick={() => {
                  const url = new URL(link.url)
                  const page = url.searchParams.get('page')
                  const params = new URLSearchParams()

                  if (search) {
params.set('search', search)
}

                  if (page) {
params.set('page', page)
}

                  router.get(`/admin/users?${params}`, { preserveState: true })
                }}
                className={`px-3 py-1 rounded ${link.active ? 'bg-purple-600 text-white' : 'bg-white dark:bg-gray-800 border'}`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ))}
          </div>
        )}

        {/* Deactivation Modal */}
        {showDeactivateModal && deactivatingAccount && (
          <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-md shadow-xl max-w-md w-full mx-4 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Deactivate User Account
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Are you sure you want to deactivate <strong>{deactivatingAccount.name}</strong>&apos;s account ({deactivatingAccount.email})?
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                This user will no longer be able to log in. Their data will be preserved.
              </p>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Reason for deactivation (optional)
                </label>
                <Input.TextArea
                  value={deactivationReason}
                  onChange={(e) => setDeactivationReason(e.target.value)}
                  className="sys-control-textarea"
                  rows={3}
                  placeholder="e.g., Unpaid subscription, violation of terms..."
                />
              </div>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => {
                    setShowDeactivateModal(false)
                    setDeactivatingAccount(null)
                  }}
                  className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={() => toggleAccountActive(deactivatingAccount.id, false)}
                  disabled={togglingActive === deactivatingAccount.id}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
                >
                  {togglingActive === deactivatingAccount.id ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <UserX className="w-4 h-4" />
                  )}
                  Deactivate
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

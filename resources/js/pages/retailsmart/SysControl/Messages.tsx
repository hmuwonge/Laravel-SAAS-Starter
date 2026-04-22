import { Link } from '@inertiajs/react'
import { Select, Input } from '@/components/ui/select'; import { Input } from '@/components/ui/input'; import { Button } from '@/components/ui/button'; import { Switch } from '@/components/ui/switch'; import { DatePicker } from '@/components/ui/date-picker'
import { Search, MessageSquare, Clock, User } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/components/AdminLayout'

interface Props {
  conversations: { data: any[] }
  filters: any
  stats: { totalConversations: number; unreadCount: number; openCount: number; urgentCount: number }
}

export default function MessagesPage({ conversations, stats }: Props) {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')

  const filteredConvos = conversations.data.filter((c: any) => {
    if (statusFilter !== 'all' && c.status !== statusFilter) {
      return false
    }

    if (priorityFilter !== 'all' && c.priority !== priorityFilter) {
      return false
    }

    if (search && !c.subject.toLowerCase().includes(search.toLowerCase())) {
      return false
    }

    return true
  })

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-700'
      case 'high': return 'bg-orange-100 text-orange-700'
      case 'normal': return 'bg-blue-100 text-blue-700'
      case 'low': return 'bg-gray-100 text-gray-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-700'
      case 'closed': return 'bg-gray-100 text-gray-600'
      case 'archived': return 'bg-gray-100 text-gray-500'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <AdminLayout title="Messages" currentPage="messages">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-6 h-6" />
              Messages
              {stats.unreadCount > 0 && (
                <span className="ml-2 inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500 rounded-full">
                  {stats.unreadCount}
                </span>
              )}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Manage user support conversations</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 max-w-sm">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              prefix={<Search className="w-4 h-4 text-gray-400" />}
              className="sys-control-input"
            />
          </div>
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'open', label: 'Open' },
              { value: 'closed', label: 'Closed' },
              { value: 'archived', label: 'Archived' },
            ]}
            className="min-w-[150px] sys-control-select"
          />
          <Select
            value={priorityFilter}
            onChange={setPriorityFilter}
            options={[
              { value: 'all', label: 'All Priority' },
              { value: 'urgent', label: 'Urgent' },
              { value: 'high', label: 'High' },
              { value: 'normal', label: 'Normal' },
              { value: 'low', label: 'Low' },
            ]}
            className="min-w-[150px] sys-control-select"
          />
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          {filteredConvos.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No conversations found</p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Conversation</th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Account</th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Status</th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Priority</th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Last Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredConvos.map((convo: any) => {
                  const unreadByAdmin = convo.unread_count > 0

                  return (
                    <tr key={convo.id} className={`hover:bg-gray-50 dark:hover:bg-gray-700 ${unreadByAdmin ? 'bg-blue-50/50 dark:bg-blue-900/20' : ''}`}>
                      <td className="px-6 py-4">
                        <Link href={`/admin/messages/${convo.id}`} className="block">
                          <div className="flex items-center gap-2">
                            <p className={`text-sm ${unreadByAdmin ? 'font-bold text-gray-900 dark:text-white' : 'font-medium text-gray-700 dark:text-gray-300'}`}>
                              {convo.subject}
                            </p>
                            {unreadByAdmin && <span className="w-2 h-2 bg-blue-500 rounded-full" />}
                          </div>
                          {convo.last_message_preview && (
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate max-w-[300px]">{convo.last_message_preview}</p>
                          )}
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{convo.account?.full_name || 'User'}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{convo.account?.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full ${getStatusColor(convo.status)}`}>
                          {convo.status === 'open' ? <Clock className="w-3 h-3" /> : <MessageSquare className="w-3 h-3" />}
                          {convo.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-full ${getPriorityColor(convo.priority)}`}>
                          {convo.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {convo.last_message_at ? new Date(convo.last_message_at).toLocaleDateString() : new Date(convo.created_at).toLocaleDateString()}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

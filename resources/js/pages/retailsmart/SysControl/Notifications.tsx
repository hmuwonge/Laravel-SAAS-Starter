import { router } from '@inertiajs/react'
import { Select, Input, Switch } from '@/components/ui/select'; import { Input } from '@/components/ui/input'; import { Button } from '@/components/ui/button'; import { Switch } from '@/components/ui/switch'; import { DatePicker } from '@/components/ui/date-picker'
import { Bell, Send, Trash2, Sparkles, Users, Clock, CreditCard, AlertTriangle, Check, Info, Loader2 } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/components/AdminLayout'

interface Props {
  notifications: { data: any[] }
  users: { id: string; email: string; full_name: string }[]
}

const notificationTypes = [
  { value: 'info', label: 'Info', icon: Info, color: 'text-blue-600' },
  { value: 'warning', label: 'Warning', icon: AlertTriangle, color: 'text-yellow-600' },
  { value: 'billing', label: 'Billing', icon: CreditCard, color: 'text-purple-600' },
  { value: 'security', label: 'Security', icon: Bell, color: 'text-red-600' },
  { value: 'success', label: 'Success', icon: Check, color: 'text-green-600' },
]

const templates = [
  {
    label: 'Subscription Expiring',
    icon: Clock,
    type: 'billing',
    title: 'Your subscription is expiring soon',
    message: 'Your subscription will end in a few days. Upgrade now to keep all your data and continue using all features.',
    link: '/account/billing',
  },
  {
    label: 'Payment Reminder',
    icon: CreditCard,
    type: 'billing',
    title: 'Payment reminder',
    message: 'Your subscription payment is due. Please complete the payment to avoid any service interruption.',
    link: '/account/billing',
  },
  {
    label: 'System Maintenance',
    icon: AlertTriangle,
    type: 'warning',
    title: 'Scheduled maintenance',
    message: 'We will be performing scheduled maintenance. Some features may be temporarily unavailable.',
  },
  {
    label: 'New Feature',
    icon: Sparkles,
    type: 'info',
    title: 'New feature available!',
    message: 'We\'ve added exciting new features to improve your experience. Check them out!',
  },
  {
    label: 'Welcome',
    icon: Check,
    type: 'success',
    title: 'Welcome to Smart POS!',
    message: 'Thank you for joining Smart POS. We\'re excited to have you on board. Get started by setting up your first company.',
    link: '/account',
  },
]

export default function NotificationsPage({ notifications = { data: [] }, users = [] }: Props) {
  const [sendForm, setSendForm] = useState({
    type: 'info',
    title: '',
    message: '',
    link: '',
    sendToAll: true,
    selectedAccountIds: [] as string[],
  })
  const [activeTemplate, setActiveTemplate] = useState<number | null>(null)
  const [sending, setSending] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)

  // Handle both paginated { data: [] } and raw array formats
  const notificationsList = Array.isArray(notifications) ? notifications : (notifications?.data || [])

  const applyTemplate = (index: number) => {
    const tmpl = templates[index]
    setSendForm({
      ...sendForm,
      type: tmpl.type,
      title: tmpl.title,
      message: tmpl.message,
      link: tmpl.link || '',
    })
    setActiveTemplate(index)
  }

  const handleFieldChange = (field: string, value: string) => {
    setSendForm({ ...sendForm, [field]: value })
    setActiveTemplate(null)
  }

  const toggleUserSelection = (id: string) => {
    const selected = sendForm.selectedAccountIds.includes(id)
      ? sendForm.selectedAccountIds.filter((i) => i !== id)
      : [...sendForm.selectedAccountIds, id]
    setSendForm({ ...sendForm, selectedAccountIds: selected })
  }

  const sendNotification = (e: React.FormEvent) => {
    e.preventDefault()

    if (!sendForm.sendToAll && sendForm.selectedAccountIds.length === 0) {
      alert('Please select at least one user or choose "Send to All"')

      return
    }

    setSending(true)
    router.post('/admin/notifications/send', {
      ...sendForm,
      accountIds: sendForm.sendToAll ? [] : sendForm.selectedAccountIds,
    }, {
      onSuccess: () => {
        setSending(false)
        setSendForm({ ...sendForm, title: '', message: '', link: '', selectedAccountIds: [] })
        setActiveTemplate(null)
      },
      onError: () => {
        setSending(false)
      },
    })
  }

  const deleteNotification = (id: string) => {
    if (!confirm('Are you sure you want to delete this notification?')) {
return
}

    setDeleting(id)
    router.delete(`/admin/notifications/${id}`, {
      onSuccess: () => setDeleting(null),
      onError: () => setDeleting(null),
    })
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString()
  }

  return (
    <AdminLayout title="Notifications" currentPage="notifications">
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Bell className="w-6 h-6" />
            Send Notifications
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Send notifications to users</p>
        </div>

        {/* Quick Templates */}
        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Quick Templates</h3>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {templates.map((tmpl, index) => {
              const Icon = tmpl.icon
              const isActive = activeTemplate === index

              return (
                <button
                  key={tmpl.label}
                  type="button"
                  onClick={() => applyTemplate(index)}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded border text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                    isActive
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 ring-1 ring-blue-500'
                      : 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {tmpl.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Send Notification Form */}
        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Send className="w-5 h-5" />
              New Notification
            </h2>
          </div>
          <form onSubmit={sendNotification} className="p-6 space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Type
                </label>
                <Select
                  value={sendForm.type}
                  onChange={(value) => handleFieldChange('type', value)}
                  options={notificationTypes.map((t) => ({ value: t.value, label: t.label }))}
                  className="w-full sys-control-select"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Title
                </label>
                <Input
                  value={sendForm.title}
                  onChange={(e) => handleFieldChange('title', e.target.value)}
                  placeholder="Notification title"
                  size="large"
                  className="sys-control-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Message
              </label>
              <Input.TextArea
                value={sendForm.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                rows={3}
                placeholder="Notification message..."
                required
                className="sys-control-textarea"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Link (Optional)
              </label>
              <Input
                value={sendForm.link}
                onChange={(e) => handleFieldChange('link', e.target.value)}
                placeholder="e.g., /account/billing"
                className="sys-control-input"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Switch
                  id="send-to-all"
                  checked={sendForm.sendToAll}
                  onChange={(checked) => setSendForm({ ...sendForm, sendToAll: checked, selectedAccountIds: [] })}
                />
                <label htmlFor="send-to-all" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Send to all users ({users.length} users)
                </label>
              </div>

              {!sendForm.sendToAll && (
                <div className="border border-gray-200 dark:border-gray-700 rounded p-4 max-h-48 overflow-y-auto">
                  <div className="space-y-2">
                    {users.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer"
                        onClick={() => toggleUserSelection(user.id)}
                      >
                        <div className="flex items-center gap-3">
                          <Switch
                            checked={sendForm.selectedAccountIds.includes(user.id)}
                            onChange={() => toggleUserSelection(user.id)}
                            size="small"
                          />
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{user.full_name}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={sending}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {sending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {sending ? 'Sending...' : 'Send Notification'}
              </button>
            </div>
          </form>
        </div>

        {/* Sent Notifications History */}
        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="font-semibold text-gray-900 dark:text-white">Recent Notifications</h2>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {notificationsList.length === 0 ? (
              <div className="p-6 text-center text-gray-500 dark:text-gray-400">
                No notifications sent yet
              </div>
            ) : (
              notificationsList.map((notif: any) => {
                const typeConfig = notificationTypes.find((t) => t.value === notif.type)
                const Icon = typeConfig?.icon || Bell

                return (
                  <div key={notif.id} className="px-6 py-4">
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded bg-gray-100 dark:bg-gray-700 ${typeConfig?.color || 'text-gray-600 dark:text-gray-400'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-medium text-gray-900 dark:text-white">{notif.title}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {formatDate(notif.created_at)}
                            </span>
                            <button
                              onClick={() => deleteNotification(notif.id)}
                              disabled={deleting === notif.id}
                              className="p-1 text-gray-400 hover:text-red-600 transition-colors disabled:opacity-50"
                              title="Delete notification"
                            >
                              {deleting === notif.id ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                <Trash2 className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{notif.message}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          To: {notif.account?.full_name || notif.account?.email || 'Unknown'}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

import { router, Link } from '@inertiajs/react'
import { Input } from '@/components/ui/select'; import { Input } from '@/components/ui/input'; import { Button } from '@/components/ui/button'; import { Switch } from '@/components/ui/switch'; import { DatePicker } from '@/components/ui/date-picker'
import { ArrowLeft, Send, Loader2, User, Headphones, Clock, CheckCircle, Archive, Mail } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/components/AdminLayout'

interface Props {
  conversation: any
}

function formatTime(date: string) {
  const d = new Date(date)
  const now = new Date()
  const diff = now.getTime() - d.getTime()

  if (diff < 86400000) {
return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

  return d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function MessageDetail({ conversation }: Props) {
  const [reply, setReply] = useState('')
  const [sending, setSending] = useState(false)

  const sendReply = (e: React.FormEvent) => {
    e.preventDefault()

    if (!reply.trim() || sending) {
return
}

    setSending(true)
    router.post(`/admin/messages/${conversation.id}/reply`, { body: reply }, {
      onSuccess: () => {
        setReply('')
        setSending(false)
      },
      onError: () => {
        setSending(false)
      },
    })
  }

  const closeConversation = () => {
    router.patch(`/admin/messages/${conversation.id}/status`, { status: 'closed' })
  }

  const archiveConversation = () => {
    router.patch(`/admin/messages/${conversation.id}/status`, { status: 'archived' })
  }

  const reopenConversation = () => {
    router.patch(`/admin/messages/${conversation.id}/status`, { status: 'open' })
  }

  return (
    <AdminLayout title={`Message: ${conversation.subject}`} currentPage="messages">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Chat Area */}
        <div className="lg:col-span-3 flex flex-col h-[calc(100vh-12rem)]">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-t-xl">
            <div className="flex items-center gap-3">
              <Link href="/admin/messages" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                <ArrowLeft className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </Link>
              <div>
                <h2 className="font-semibold text-gray-900 dark:text-white">{conversation.subject}</h2>
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <span className={`inline-flex items-center gap-1 ${conversation.status === 'open' ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>
                    {conversation.status === 'open' ? <Clock className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                    {conversation.status}
                  </span>
                  {conversation.category && <span className="capitalize">| {conversation.category}</span>}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {conversation.status === 'open' && (
                <button
                  onClick={closeConversation}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                >
                  Close
                </button>
              )}
              {conversation.status === 'closed' && (
                <>
                  <button
                    onClick={reopenConversation}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/40 rounded"
                  >
                    Reopen
                  </button>
                  <button
                    onClick={archiveConversation}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                  >
                    <Archive className="w-3.5 h-3.5" /> Archive
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900">
            {conversation.messages?.map((msg: any) => {
              const isAdmin = msg.sender_id !== conversation.account_id

              return (
                <div
                  key={msg.id}
                  className={`flex ${isAdmin ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="max-w-[75%]">
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        isAdmin ? 'bg-purple-100 dark:bg-purple-900/30' : 'bg-blue-100 dark:bg-blue-900/30'
                      }`}>
                        {isAdmin
                          ? <Headphones className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                          : <User className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                        }
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400">{msg.sender?.full_name || (isAdmin ? 'Support' : 'User')}</span>
                      <span className="text-[11px] text-gray-400">{formatTime(msg.created_at)}</span>
                    </div>
                    <div className={`rounded-md px-4 py-2.5 ${
                      isAdmin
                        ? 'bg-purple-600 dark:bg-purple-700 text-white'
                        : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700'
                    }`}>
                      <p className="text-sm whitespace-pre-wrap">{msg.body}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Reply */}
          <form onSubmit={sendReply} className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-b-xl">
            <div className="flex items-end gap-3">
              <Input.TextArea
                value={reply}
                onChange={e => setReply(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    sendReply(e)
                  }
                }}
                placeholder="Type your reply..."
                rows={1}
                className="sys-control-textarea flex-1"
              />
              <button
                type="submit"
                disabled={sending || !reply.trim()}
                className="p-2.5 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-50"
              >
                {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Account Info */}
          {conversation.account && (
            <div className="bg-white dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700 p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-3">Account</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-900 dark:text-white">{conversation.account.full_name || 'User'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{conversation.account.email}</span>
                </div>
              </div>
            </div>
          )}

          {/* Conversation Details */}
          <div className="bg-white dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-3">Details</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Priority</label>
                <p className="text-sm text-gray-900 dark:text-white capitalize">{conversation.priority || 'Normal'}</p>
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Category</label>
                <p className="text-sm text-gray-900 dark:text-white capitalize">{conversation.category || 'General'}</p>
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Created</label>
                <p className="text-sm text-gray-900 dark:text-white">{new Date(conversation.created_at).toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

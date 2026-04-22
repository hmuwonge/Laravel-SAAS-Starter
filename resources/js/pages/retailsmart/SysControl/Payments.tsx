import { router } from '@inertiajs/react'
import { Input } from '@/components/ui/select'; import { Input } from '@/components/ui/input'; import { Button } from '@/components/ui/button'; import { Switch } from '@/components/ui/switch'; import { DatePicker } from '@/components/ui/date-picker'
import { Check, X, Clock, AlertCircle, Eye, CreditCard, Building2, FileText, Loader2, DollarSign } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/components/AdminLayout'
import { formatCurrencyWithSymbol } from '@/components/utils/currency'

interface Props {
  payments: { data: any[]; links: any[] }
  payhereTransactions: { data: any[]; links: any[] }
  filters: any
  stats: {
    pending: { count: number; total: number }
    approved: { count: number; total: number }
    rejected: { count: number }
    payhere: { pending: number; success: number; failed: number; cancelled: number; revenue: number }
  }
}

export default function PaymentsPage({ payments, payhereTransactions, stats }: Props) {
  const [activeTab, setActiveTab] = useState<'bank_deposits' | 'payhere'>('bank_deposits')
  const [viewingPayment, setViewingPayment] = useState<any>(null)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending')
  const [phFilter, setPhFilter] = useState<'all' | 'pending' | 'success' | 'failed' | 'cancelled'>('all')
  const [processing, setProcessing] = useState<string | null>(null)
  const [reviewNotes, setReviewNotes] = useState('')

  const filteredPayments = filter === 'all'
    ? payments.data
    : payments.data.filter((p: any) => p.status === filter)

  const filteredPayhere = phFilter === 'all'
    ? payhereTransactions.data
    : payhereTransactions.data.filter((t: any) => t.status === phFilter)

  const approve = (id: string) => {
    setProcessing(id)
    router.post(`/admin/payments/${id}/approve`, { reviewNotes }, {
      onSuccess: () => {
        setProcessing(null)
        setReviewNotes('')
        setViewingPayment(null)
      },
      onError: () => setProcessing(null),
    })
  }

  const reject = (id: string) => {
    setProcessing(id)
    router.post(`/admin/payments/${id}/reject`, { rejection_reason: reviewNotes }, {
      onSuccess: () => {
        setProcessing(null)
        setReviewNotes('')
        setViewingPayment(null)
      },
      onError: () => setProcessing(null),
    })
  }

  // Quick stats
  const pendingCount = filteredPayments.filter((p: any) => p.status === 'pending').length
  const pendingTotal = filteredPayments
    .filter((p: any) => p.status === 'pending')
    .reduce((sum: number, p: any) => sum + Number(p.amount), 0)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">
            <Clock className="w-3 h-3" />
            Pending
          </span>
        )
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
            <Check className="w-3 h-3" />
            Approved
          </span>
        )
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full">
            <X className="w-3 h-3" />
            Rejected
          </span>
        )
      default:
        return null
    }
  }

  const getPhStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full"><Clock className="w-3 h-3" />Pending</span>
      case 'success':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full"><Check className="w-3 h-3" />Success</span>
      case 'failed':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full"><X className="w-3 h-3" />Failed</span>
      case 'cancelled':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"><X className="w-3 h-3" />Cancelled</span>
      default:
        return null
    }
  }

  return (
    <AdminLayout title="Payments" currentPage="payments">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Payments</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Review PayHere transactions and bank deposit payments</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-700 rounded p-1 w-fit">
          <button
            onClick={() => setActiveTab('bank_deposits')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'bank_deposits'
                ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
            }`}
          >
            <Building2 className="w-4 h-4" />
            Bank Deposits
          </button>
          <button
            onClick={() => setActiveTab('payhere')}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'payhere'
                ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            PayHere Transactions
          </button>
        </div>

        {activeTab === 'bank_deposits' && (
          <>
            {/* Quick Stats */}
            {filter === 'pending' && pendingCount > 0 && (
              <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-md px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-orange-600" />
                  <span className="font-medium text-orange-900 dark:text-orange-300">
                    {pendingCount} pending payment{pendingCount !== 1 ? 's' : ''} totaling{' '}
                    <strong>{formatCurrencyWithSymbol(pendingTotal, 'USD')}</strong>
                  </span>
                </div>
              </div>
            )}

            {/* Filters */}
            <div className="flex gap-2">
              {(['pending', 'approved', 'rejected', 'all'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                    filter === status
                      ? 'bg-gray-900 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>

            {/* Bank Deposits Table */}
            <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">User</th>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Amount</th>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Expected</th>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Period</th>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Reference</th>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Status</th>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredPayments.map((payment: any) => {
                    const expectedAmount = payment.expected_amount ? parseFloat(payment.expected_amount) : null
                    const amountMatches = expectedAmount !== null && Math.abs(parseFloat(payment.amount) - expectedAmount) < 1

                    return (
                      <tr key={payment.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{payment.account?.full_name || 'N/A'}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{payment.account?.email}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-semibold text-gray-900 dark:text-white">{formatCurrencyWithSymbol(parseFloat(payment.amount), 'USD')}</p>
                        </td>
                        <td className="px-6 py-4">
                          {expectedAmount !== null ? (
                            <div>
                              <p className={`text-sm font-medium ${amountMatches ? 'text-green-600' : 'text-red-600'}`}>
                                {formatCurrencyWithSymbol(expectedAmount, 'USD')}
                              </p>
                              {!amountMatches && (
                                <div className="flex items-center gap-1 text-xs text-red-500">
                                  <AlertCircle className="w-3 h-3" />
                                  Mismatch
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-gray-400 text-sm">N/A</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-600 dark:text-gray-400">{payment.period_months ? `${payment.period_months} month(s)` : '-'}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-600 dark:text-gray-400 font-mono text-sm">{payment.bank_reference || '-'}</p>
                        </td>
                        <td className="px-6 py-4">{getStatusBadge(payment.status)}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setViewingPayment(payment)}
                              className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                              title="View Details"
                            >
                              <FileText className="w-4 h-4" />
                            </button>
                            {payment.receipt_url && (
                              <button
                                onClick={() => window.open(payment.receipt_url, '_blank')}
                                className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                                title="View Receipt"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            )}
                            {payment.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => approve(payment.id)}
                                  disabled={processing === payment.id}
                                  className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 rounded disabled:opacity-50"
                                  title="Approve"
                                >
                                  {processing === payment.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                                </button>
                                <button
                                  onClick={() => reject(payment.id)}
                                  disabled={processing === payment.id}
                                  className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded disabled:opacity-50"
                                  title="Reject"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Payment Detail Modal */}
            {viewingPayment && (
              <div
                className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50"
                onClick={() => setViewingPayment(null)}
              >
                <div
                  className="bg-white dark:bg-gray-800 rounded-md p-6 max-w-lg w-full mx-4 max-h-[90vh] overflow-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Payment Details</h3>
                    <button onClick={() => setViewingPayment(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Customer</p>
                        <p className="font-medium text-gray-900 dark:text-white">{viewingPayment.account?.full_name || 'N/A'}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{viewingPayment.account?.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Amount Paid</p>
                        <p className="text-xl font-bold text-gray-900 dark:text-white">{formatCurrencyWithSymbol(parseFloat(viewingPayment.amount), 'USD')}</p>
                      </div>
                    </div>

                    <hr className="dark:border-gray-700" />

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Expected Amount</p>
                        <p className="text-xl font-bold text-gray-900 dark:text-white">
                          {viewingPayment.expected_amount ? formatCurrencyWithSymbol(parseFloat(viewingPayment.expected_amount), 'USD') : 'N/A'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Period</p>
                        <p className="font-medium text-gray-900 dark:text-white">{viewingPayment.period_months ? `${viewingPayment.period_months} month(s)` : 'N/A'}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Bank Reference</p>
                        <p className="font-medium text-gray-900 dark:text-white font-mono">{viewingPayment.bank_reference || '-'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
                        <p className="font-medium text-gray-900 dark:text-white">{new Date(viewingPayment.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>

                    {viewingPayment.customer_notes && (
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Customer Notes</p>
                        <p className="text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700/50 rounded p-3 text-sm">{viewingPayment.customer_notes}</p>
                      </div>
                    )}

                    {viewingPayment.receipt_url && (
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Receipt</p>
                        <img src={viewingPayment.receipt_url} alt="Payment Receipt" className="max-w-full rounded border" />
                      </div>
                    )}

                    {viewingPayment.review_notes && (
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Review Notes</p>
                        <p className="text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700/50 rounded p-3 text-sm">{viewingPayment.review_notes}</p>
                      </div>
                    )}

                    {viewingPayment.status === 'pending' && (
                      <>
                        <hr className="dark:border-gray-700" />
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Review Notes (optional)</label>
                          <Input.TextArea
                            value={reviewNotes}
                            onChange={(e) => setReviewNotes(e.target.value)}
                            className="sys-control-textarea"
                            placeholder="Add notes about this payment..."
                            rows={3}
                          />
                        </div>
                        <div className="flex gap-3">
                          <button
                            onClick={() => approve(viewingPayment.id)}
                            disabled={processing === viewingPayment.id}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 font-medium"
                          >
                            {processing === viewingPayment.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                            Approve
                          </button>
                          <button
                            onClick={() => reject(viewingPayment.id)}
                            disabled={processing === viewingPayment.id}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50 font-medium"
                          >
                            <X className="w-4 h-4" />
                            Reject
                          </button>
                        </div>
                      </>
                    )}

                    {viewingPayment.status !== 'pending' && (
                      <div className="flex justify-center pt-2">{getStatusBadge(viewingPayment.status)}</div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* PayHere Transactions Tab */}
        {activeTab === 'payhere' && (
          <>
            {/* Filters */}
            <div className="flex gap-2">
              {(['all', 'pending', 'success', 'failed', 'cancelled'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setPhFilter(status)}
                  className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                    phFilter === status
                      ? 'bg-gray-900 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>

            {/* PayHere Table */}
            <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Order ID</th>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Customer</th>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Amount</th>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Method</th>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Date</th>
                    <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredPayhere.map((txn: any) => (
                    <tr key={txn.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-6 py-4 text-sm font-mono">{txn.payhere_order_id}</td>
                      <td className="px-6 py-4 text-sm">{txn.customer_email || 'N/A'}</td>
                      <td className="px-6 py-4 text-sm font-semibold">{formatCurrencyWithSymbol(parseFloat(txn.amount), 'USD')}</td>
                      <td className="px-6 py-4 text-sm">{txn.payment_method || '-'}</td>
                      <td className="px-6 py-4 text-sm">{txn.paid_at ? new Date(txn.paid_at).toLocaleDateString() : '-'}</td>
                      <td className="px-6 py-4">{getPhStatusBadge(txn.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  )
}

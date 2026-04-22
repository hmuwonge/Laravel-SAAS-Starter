import AdminLayout from '@/components/AdminLayout'
import { formatCurrencyWithSymbol } from '@/components/utils/currency'

interface Props {
  transactions: { data: any[]; links: any[] }
  filters: any
  stats: { pending: number; success: number; failed: number; cancelled: number; totalRevenue: number }
}

export default function PayHereTransactionsPage({ transactions, stats }: Props) {
  return (
    <AdminLayout title="PayHere Transactions" currentPage="payments">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 border border-orange-200">
            <p className="text-sm text-orange-600">Pending</p>
            <p className="text-2xl font-bold text-orange-700">{stats.pending}</p>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-4 border border-emerald-200">
            <p className="text-sm text-emerald-600">Success</p>
            <p className="text-2xl font-bold text-emerald-700">{stats.success}</p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border border-red-200">
            <p className="text-sm text-red-600">Failed</p>
            <p className="text-2xl font-bold text-red-700">{stats.failed}</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-900/20 rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-600">Cancelled</p>
            <p className="text-2xl font-bold text-gray-700">{stats.cancelled}</p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200">
            <p className="text-sm text-purple-600">Revenue</p>
            <p className="text-2xl font-bold text-purple-700">{formatCurrencyWithSymbol(stats.totalRevenue, 'USD')}</p>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Paid At</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {transactions.data.map((txn: any) => (
                <tr key={txn.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-6 py-4 text-sm font-mono">{txn.payhere_order_id}</td>
                  <td className="px-6 py-4 text-sm">
                    <p>{txn.customer_email || 'N/A'}</p>
                    {txn.customer_phone && <p className="text-xs text-gray-500">{txn.customer_phone}</p>}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold">{formatCurrencyWithSymbol(parseFloat(txn.amount), 'USD')}</td>
                  <td className="px-6 py-4 text-sm">{txn.payment_method || '-'}</td>
                  <td className="px-6 py-4 text-sm">{txn.paid_at ? new Date(txn.paid_at).toLocaleString() : '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      txn.status === 'success' ? 'bg-green-100 text-green-700' :
                      txn.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                      txn.status === 'failed' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-2">
          {transactions.links.map((link: any, i: number) => (
            <button
              key={i}
              disabled={!link.url}
              className={`px-3 py-1 rounded ${link.active ? 'bg-purple-600 text-white' : 'bg-white dark:bg-gray-800 border'}`}
              dangerouslySetInnerHTML={{ __html: link.label }}
            />
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}

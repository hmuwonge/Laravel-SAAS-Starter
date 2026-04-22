'use client'

import { Link } from '@inertiajs/react'
import { Home, ChevronRight, AlertTriangle, Package, Loader2, Search } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'
import { useCompany } from '@/components/providers/CompanyContextProvider'
import { toast } from '@/components/ui/toast'
import { formatCurrency } from '@/components/utils/currency'

interface LowStockItem {
  itemId: string
  itemName: string
  itemSku: string | null
  categoryName: string
  supplierName: string
  warehouseId: string
  currentStock: number
  minStock: number
  suggestedQty: number
}

interface LowStockResponse {
  data: LowStockItem[]
}

export default function LowStockPage() {
  const { tenantSlug, currency } = useCompany()
  const [items, setItems] = useState<LowStockItem[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/reports/reorder-suggestions')
      if (res.ok) {
        const data: LowStockResponse = await res.json()
        setItems(data.data ?? [])
      } else {
        toast.error('Failed to load low stock items')
      }
    } catch {
      toast.error('Error loading low stock data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const filtered = items.filter(item => {
    if (!search) return true
    const q = search.toLowerCase()
    return item.itemName?.toLowerCase().includes(q) || item.itemSku?.toLowerCase().includes(q)
  })

  const outOfStock = filtered.filter(i => i.currentStock <= 0).length
  const critical = filtered.filter(i => i.currentStock > 0 && i.currentStock <= i.minStock * 0.5).length

  return (
    <div className="space-y-4 p-4 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
        <Link href={`/c/${tenantSlug}/dashboard`} className="hover:text-blue-600 dark:hover:text-blue-400">
          <Home size={14} />
        </Link>
        <ChevronRight size={14} />
        <Link href={`/c/${tenantSlug}/stock`} className="hover:text-blue-600 dark:hover:text-blue-400">Stock</Link>
        <ChevronRight size={14} />
        <span>Low Stock Items</span>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded">
            <AlertTriangle size={20} className="text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Low Stock Items</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Items at or below their minimum stock level</p>
          </div>
        </div>
        <Link
          href={`/c/${tenantSlug}/stock/reorder-dashboard`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
        >
          View Reorder Dashboard
        </Link>
      </div>

      {/* Summary */}
      {!loading && (
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 p-3">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">{filtered.length}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Total Low Stock</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 p-3">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{outOfStock}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Out of Stock</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 p-3">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{critical}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Critical (&lt;50% of Min)</div>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search by name or SKU..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <Loader2 size={24} className="animate-spin mx-auto text-gray-400" />
            <p className="text-sm text-gray-500 mt-2">Loading low stock items...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center">
            <Package size={32} className="mx-auto text-gray-300 dark:text-gray-600" />
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              {search ? 'No items match your search' : 'All items have sufficient stock'}
            </p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Item</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">SKU</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Warehouse</th>
                <th className="text-right px-4 py-2 text-xs font-medium text-gray-500 uppercase">Current</th>
                <th className="text-right px-4 py-2 text-xs font-medium text-gray-500 uppercase">Min Level</th>
                <th className="text-right px-4 py-2 text-xs font-medium text-gray-500 uppercase">Deficit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filtered.map((item, idx) => {
                const isOut = item.currentStock <= 0
                const isCritical = !isOut && item.currentStock <= item.minStock * 0.5
                return (
                  <tr key={item.itemId ?? idx} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="px-4 py-2">
                      <Link
                        href={`/c/${tenantSlug}/items`}
                        className="font-medium text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        {item.itemName}
                      </Link>
                    </td>
                    <td className="px-4 py-2 text-gray-500">{item.itemSku ?? '—'}</td>
                    <td className="px-4 py-2 text-gray-500">{item.categoryName ?? '—'}</td>
                    <td className="px-4 py-2 text-gray-500">{item.supplierName ?? '—'}</td>
                    <td className="px-4 py-2 text-right">
                      <span className={`font-semibold ${isOut ? 'text-red-600' : isCritical ? 'text-orange-500' : 'text-yellow-600'}`}>
                        {item.currentStock}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-right text-gray-600 dark:text-gray-400">{item.minStock}</td>
                    <td className="px-4 py-2 text-right">
                      <span className="font-medium text-red-600 dark:text-red-400">
                        {item.currentStock <= 0 ? `-${item.minStock}` : `-${Math.max(0, item.minStock - item.currentStock)}`}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
        {!loading && filtered.length > 0 && (
          <div className="px-4 py-2 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-400">
            {filtered.length} item{filtered.length !== 1 ? 's' : ''} below minimum stock
          </div>
        )}
      </div>
    </div>
  )
}

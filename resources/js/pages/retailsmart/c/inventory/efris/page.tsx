'use client'

import { Link } from '@inertiajs/react'
import { Home, ChevronRight, RefreshCw, CheckCircle, XCircle, AlertCircle, Loader2, Upload, Package } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'
import { useCompany } from '@/components/providers/CompanyContextProvider'
import { toast } from '@/components/ui/toast'

interface EfrisProduct {
  id: string
  name: string
  sku: string | null
  efris_code: string | null
  efris_status: 'registered' | 'pending' | 'failed' | null
  efris_synced_at: string | null
}

interface ProductsResponse {
  data: EfrisProduct[]
  total: number
}

export default function EfrisInventoryPage() {
  const { tenantSlug } = useCompany()
  const [products, setProducts] = useState<EfrisProduct[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [planError, setPlanError] = useState<string | null>(null)
  const [syncing, setSyncing] = useState(false)
  const [bulkRegistering, setBulkRegistering] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setPlanError(null)
    try {
      const res = await fetch('/api/efris/products')
      if (res.status === 403) {
        const body = await res.json().catch(() => ({}))
        setPlanError(body.error ?? 'EFRIS is only available on the Enterprise plan.')
        return
      }
      if (res.ok) {
        const data: ProductsResponse = await res.json()
        setProducts(Array.isArray(data) ? data : (data.data ?? []))
        setTotal(Array.isArray(data) ? data.length : (data.total ?? 0))
      } else {
        toast.error('Failed to load EFRIS products')
      }
    } catch {
      toast.error('Error loading EFRIS products')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  async function handleSync() {
    setSyncing(true)
    try {
      const res = await fetch('/api/efris/products/sync', { method: 'POST' })
      if (res.ok) {
        toast.success('EFRIS product sync completed')
        await fetchProducts()
      } else {
        const err = await res.json().catch(() => ({}))
        toast.error(err.message || 'Sync failed')
      }
    } catch {
      toast.error('Error syncing products')
    } finally {
      setSyncing(false)
    }
  }

  async function handleBulkRegister() {
    if (selectedIds.size === 0) {
      toast.error('Select at least one product to register')
      return
    }
    setBulkRegistering(true)
    try {
      const res = await fetch('/api/efris/products/bulk-register', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: Array.from(selectedIds) }),
      })
      if (res.ok) {
        toast.success(`${selectedIds.size} product(s) submitted for registration`)
        setSelectedIds(new Set())
        await fetchProducts()
      } else {
        const err = await res.json().catch(() => ({}))
        toast.error(err.message || 'Registration failed')
      }
    } catch {
      toast.error('Error registering products')
    } finally {
      setBulkRegistering(false)
    }
  }

  function toggleSelect(id: string) {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function toggleSelectAll() {
    if (selectedIds.size === products.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(products.map(p => p.id)))
    }
  }

  const statusBadge = (status: EfrisProduct['efris_status']) => {
    if (status === 'registered') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
          <CheckCircle size={11} /> Registered
        </span>
      )
    }
    if (status === 'failed') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400">
          <XCircle size={11} /> Failed
        </span>
      )
    }
    if (status === 'pending') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400">
          <AlertCircle size={11} /> Pending
        </span>
      )
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
        Not Synced
      </span>
    )
  }

  const registered = products.filter(p => p.efris_status === 'registered').length
  const pending = products.filter(p => p.efris_status === 'pending').length
  const failed = products.filter(p => p.efris_status === 'failed').length
  const unsynced = products.filter(p => !p.efris_status).length

  return (
    <div className="space-y-4 p-4 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
        <Link href={`/c/${tenantSlug}/dashboard`} className="hover:text-blue-600 dark:hover:text-blue-400"><Home size={14} /></Link>
        <ChevronRight size={14} />
        <Link href={`/c/${tenantSlug}/stock`} className="hover:text-blue-600 dark:hover:text-blue-400">Inventory</Link>
        <ChevronRight size={14} />
        <span>EFRIS Product Sync</span>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded">
            <Package size={20} className="text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">EFRIS Product Sync</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Manage and register products with the Uganda Revenue Authority</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {selectedIds.size > 0 && (
            <button
              onClick={handleBulkRegister}
              disabled={bulkRegistering}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-600 text-white rounded text-sm hover:bg-green-700 disabled:opacity-50"
            >
              {bulkRegistering ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
              Register {selectedIds.size} Selected
            </button>
          )}
          <button
            onClick={handleSync}
            disabled={syncing || loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 disabled:opacity-50"
          >
            {syncing ? <Loader2 size={14} className="animate-spin" /> : <RefreshCw size={14} />}
            Sync with EFRIS
          </button>
        </div>
      </div>

      {/* Plan gate */}
      {planError && (
        <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 p-10 text-center">
          <div className="mx-auto w-14 h-14 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center mb-4">
            <Package size={28} className="text-yellow-600 dark:text-yellow-400" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Enterprise Plan Required</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 max-w-md mx-auto">{planError}</p>
          <Link
            href={`/c/${tenantSlug}/settings`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
          >
            View Plan &amp; Billing
          </Link>
        </div>
      )}

      {/* Summary Cards + Table — only shown when plan is OK */}
      {!planError && (
        <>
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Registered', count: registered, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20' },
          { label: 'Pending', count: pending, color: 'text-yellow-600', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
          { label: 'Failed', count: failed, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20' },
          { label: 'Not Synced', count: unsynced, color: 'text-gray-500', bg: 'bg-gray-50 dark:bg-gray-700/30' },
        ].map(s => (
          <div key={s.label} className={`rounded border border-gray-200 dark:border-gray-700 p-3 ${s.bg}`}>
            <div className={`text-2xl font-bold ${s.color}`}>{s.count}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <Loader2 size={24} className="animate-spin mx-auto text-gray-400" />
            <p className="text-sm text-gray-500 mt-2">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="p-8 text-center">
            <Package size={32} className="mx-auto text-gray-300 dark:text-gray-600" />
            <p className="text-gray-500 dark:text-gray-400 mt-2">No products found</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
                <th className="px-4 py-2 w-8">
                  <input
                    type="checkbox"
                    checked={selectedIds.size === products.length && products.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-gray-300"
                  />
                </th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">SKU</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">EFRIS Code</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Last Synced</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-4 py-2">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(product.id)}
                      onChange={() => toggleSelect(product.id)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  <td className="px-4 py-2 font-medium text-gray-900 dark:text-white">{product.name}</td>
                  <td className="px-4 py-2 text-gray-500">{product.sku ?? '—'}</td>
                  <td className="px-4 py-2 text-gray-500 font-mono text-xs">{product.efris_code ?? '—'}</td>
                  <td className="px-4 py-2">{statusBadge(product.efris_status)}</td>
                  <td className="px-4 py-2 text-gray-400 text-xs">
                    {product.efris_synced_at
                      ? new Date(product.efris_synced_at).toLocaleDateString()
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!loading && products.length > 0 && (
          <div className="px-4 py-2 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-400">
            {total} product{total !== 1 ? 's' : ''} total
          </div>
        )}
      </div>
        </>
      )}
    </div>
  )
}

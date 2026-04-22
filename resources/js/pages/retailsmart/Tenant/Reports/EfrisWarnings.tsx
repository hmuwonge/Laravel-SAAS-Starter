import { Link, Head } from '@inertiajs/react'
import { ChevronRight, Home, AlertTriangle, Package, Receipt, RefreshCw, Loader2, Filter, Search } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'
import { EfrisStatusBadge } from '@/components/sales/EfrisStatusBadge'

interface EfrisWarning {
  id: string
  module: 'sales' | 'products' | 'stock'
  type: 'error' | 'warning'
  entityId: string
  entityName: string
  message: string
  details?: string
  createdAt: string
  resolved: boolean
}

interface ModuleStats {
  module: string
  errors: number
  warnings: number
}

export default function EfrisWarningsPage() {
  const [warnings, setWarnings] = useState<EfrisWarning[]>([])
  const [loading, setLoading] = useState(true)
  const [moduleFilter, setModuleFilter] = useState<'all' | 'sales' | 'products' | 'stock'>('all')
  const [typeFilter, setTypeFilter] = useState<'all' | 'error' | 'warning'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [stats, setStats] = useState<ModuleStats[]>([
    { module: 'sales', errors: 0, warnings: 0 },
    { module: 'products', errors: 0, warnings: 0 },
    { module: 'stock', errors: 0, warnings: 0 },
  ])

  const fetchWarnings = useCallback(async () => {
    setLoading(true)
    try {
      // Fetch sales with failed EFRIS submissions
      const salesRes = await fetch('/api/reports/efris-submissions?status=failed&pageSize=100')
      const salesData = await salesRes.json()
      const salesWarnings: EfrisWarning[] = (salesData.data || []).map((s: any) => ({
        id: `sale-${s.id}`,
        module: 'sales',
        type: 'error',
        entityId: s.id,
        entityName: s.saleNo,
        message: 'EFRIS submission failed',
        details: s.efrisError,
        createdAt: s.createdAt,
        resolved: false,
      }))

      // Fetch products without EFRIS codes
      const productsRes = await fetch('/api/efris/products?status=pending&pageSize=100')
      const productsData = await productsRes.json()
      const productsWarnings: EfrisWarning[] = (productsData.data || []).map((p: any) => ({
        id: `product-${p.id}`,
        module: 'products',
        type: 'warning',
        entityId: p.id,
        entityName: p.name,
        message: 'Product not registered with EFRIS',
        details: 'This product needs to be registered with EFRIS before it can be used in fiscalized sales',
        createdAt: p.createdAt,
        resolved: false,
      }))

      // Combine all warnings
      const allWarnings = [...salesWarnings, ...productsWarnings]
      setWarnings(allWarnings)

      // Calculate stats
      setStats([
        {
          module: 'sales',
          errors: salesWarnings.filter((w: EfrisWarning) => w.type === 'error').length,
          warnings: salesWarnings.filter((w: EfrisWarning) => w.type === 'warning').length,
        },
        {
          module: 'products',
          errors: productsWarnings.filter((w: EfrisWarning) => w.type === 'error').length,
          warnings: productsWarnings.filter((w: EfrisWarning) => w.type === 'warning').length,
        },
        {
          module: 'stock',
          errors: 0,
          warnings: 0,
        },
      ])
    } catch (error) {
      console.error('Failed to fetch EFRIS warnings:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchWarnings()
  }, [fetchWarnings])

  const filteredWarnings = warnings.filter(w => {
    const matchesModule = moduleFilter === 'all' || w.module === moduleFilter
    const matchesType = typeFilter === 'all' || w.type === typeFilter
    const matchesSearch = searchQuery === '' || 
      w.entityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.message.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesModule && matchesType && matchesSearch
  })

  const getModuleIcon = (module: string) => {
    switch (module) {
      case 'sales': return <Receipt size={16} />
      case 'products': return <Package size={16} />
      case 'stock': return <RefreshCw size={16} />
      default: return <AlertTriangle size={16} />
    }
  }

  const getModuleLabel = (module: string) => {
    switch (module) {
      case 'sales': return 'Sales'
      case 'products': return 'Products'
      case 'stock': return 'Stock'
      default: return module
    }
  }

  const getEntityLink = (warning: EfrisWarning) => {
    switch (warning.module) {
      case 'sales': return `/c/sales/${warning.entityId}`
      case 'products': return `/c/inventory/${warning.entityId}`
      default: return '#'
    }
  }

  return (
    <>
      <Head title="EFRIS Validation Warnings" />
      <div className="space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
          <Link href="/dashboard" className="hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
            <Home size={14} />
          </Link>
          <ChevronRight size={14} />
          <span className="text-gray-900 dark:text-white font-medium">EFRIS Validation Warnings</span>
        </nav>

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">EFRIS Validation Warnings</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Monitor and resolve EFRIS-related validation issues across all modules
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map(stat => (
            <div key={stat.module} className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  {getModuleIcon(stat.module)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                    {getModuleLabel(stat.module)}
                  </p>
                  <div className="flex gap-3 mt-1">
                    <span className="text-xs text-red-600 dark:text-red-400">
                      {stat.errors} errors
                    </span>
                    <span className="text-xs text-yellow-600 dark:text-yellow-400">
                      {stat.warnings} warnings
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-gray-400" />
              <select
                value={moduleFilter}
                onChange={(e) => setModuleFilter(e.target.value as typeof moduleFilter)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white text-sm"
              >
                <option value="all">All Modules</option>
                <option value="sales">Sales</option>
                <option value="products">Products</option>
                <option value="stock">Stock</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white text-sm"
              >
                <option value="all">All Types</option>
                <option value="error">Errors</option>
                <option value="warning">Warnings</option>
              </select>
            </div>
            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
              <Search size={16} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search warnings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white text-sm"
              />
            </div>
            <button
              onClick={fetchWarnings}
              className="p-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
              title="Refresh"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Warnings Table */}
        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
          ) : filteredWarnings.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              {warnings.length === 0 ? 'No EFRIS warnings found' : 'No warnings match your filters'}
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Module</th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Type</th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Entity</th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Message</th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Date</th>
                  <th className="text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredWarnings.map((warning) => (
                  <tr key={warning.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {getModuleIcon(warning.module)}
                        <span className="text-sm font-medium capitalize">
                          {getModuleLabel(warning.module)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full ${
                        warning.type === 'error'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {warning.type === 'error' ? (
                          <AlertTriangle size={12} />
                        ) : (
                          <AlertTriangle size={12} />
                        )}
                        {warning.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium">{warning.entityName}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm">{warning.message}</p>
                        {warning.details && (
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {warning.details.length > 100 ? `${warning.details.slice(0, 100)}...` : warning.details}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                      {new Date(warning.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={getEntityLink(warning)}
                          className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          View
                        </Link>
                        {warning.module === 'sales' && warning.type === 'error' && (
                          <EfrisStatusBadge
                            saleId={warning.entityId}
                            efrisStatus="failed"
                            efrisError={warning.details}
                            onResubmitSuccess={fetchWarnings}
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  )
}

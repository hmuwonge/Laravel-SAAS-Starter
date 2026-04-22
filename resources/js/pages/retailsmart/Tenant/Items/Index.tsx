'use client'

import { router, Link, usePage } from '@inertiajs/react'
import { Plus, Pencil, Trash2, Search, Eye, RefreshCw, Warehouse, Download, Upload } from 'lucide-react'
import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { ItemFormModal } from '@/components/tenant/ItemFormModal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ConfirmModal } from '@/components/ui/confirm-modal'
import { Input } from '@/components/ui/input'
import { Modal } from '@/components/ui/modal'
import { Pagination } from '@/components/ui/pagination'
import { WarehouseSelector } from '@/components/ui/warehouse-selector'
import AppLayout from '@/layouts/app-layout'
import type { Item, Category, Supplier } from '@/types'
import { usePaginatedData } from '@/hooks/use-paginated-data'

interface Props {
  items: { data: Item[]; links: any[]; current_page: number; last_page: number; per_page: number; total: number }
  categories: Category[]
  warehouses: any[]
  filters: { search?: string; warehouse_id?: string; filter?: string }
  stats: { total: number; lowStock: number; inactive: number }
}

interface Reservation {
  id: string
  type: string
  quantity: number
  reference_id: string
  reference_no: string
  customer: string
  vehicle: string | null
  created_at: string | null
}

export default function ItemsIndex({ items, categories, warehouses, filters, stats }: Props) {
  const { component } = usePage()
  const [search, setSearch] = useState(filters.search || '')
  const [warehouseFilter, setWarehouseFilter] = useState<string | null>(filters.warehouse_id || null)
  const [showFormModal, setShowFormModal] = useState(false)
  const [editingItem, setEditingItem] = useState<Item | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [showReservations, setShowReservations] = useState(false)
  const [reservationDetails, setReservationDetails] = useState<any>(null)
  const [loadingReservations, setLoadingReservations] = useState(false)
  const [showWarehouseStock, setShowWarehouseStock] = useState(false)
  const [warehouseStockDetails, setWarehouseStockDetails] = useState<any>(null)
  const [loadingWarehouseStock, setLoadingWarehouseStock] = useState(false)
  const [isLowStockFilter, setIsLowStockFilter] = useState(filters.filter === 'low-stock')

  const currentReservationItemId = useRef<string | null>(null)

  const handleDelete = async () => {
    if (!deleteId) {
return
}

    setDeleting(true)
    router.delete(route('items.destroy', deleteId), {
      onSuccess: () => {
        setDeleteId(null)
      },
      onFinish: () => setDeleting(false),
    })
  }

  const handleEdit = (item: Item) => {
    setEditingItem(item)
    setShowFormModal(true)
  }

  const handleAdd = () => {
    setEditingItem(null)
    setShowFormModal(true)
  }

  const viewReservations = async (itemId: string) => {
    currentReservationItemId.current = itemId
    setLoadingReservations(true)
    setShowReservations(true)

    try {
      const res = await fetch(`/api/tenant/items/${itemId}/reservations`)

      if (res.ok) {
        const data = await res.json()
        setReservationDetails(data)
      }
    } catch (error) {
      console.error('Error fetching reservations:', error)
    } finally {
      setLoadingReservations(false)
    }
  }

  const viewWarehouseStock = async (itemId: string) => {
    setLoadingWarehouseStock(true)
    setShowWarehouseStock(true)

    try {
      const res = await fetch(`/api/tenant/items/${itemId}/warehouse-stock`)

      if (res.ok) {
        const data = await res.json()
        setWarehouseStockDetails(data)
      }
    } catch (error) {
      console.error('Error fetching warehouse stock:', error)
    } finally {
      setLoadingWarehouseStock(false)
    }
  }

  const filteredItems = useMemo(() => {
    if (!isLowStockFilter) {
return items.data
}

    return items.data.filter((item: Item) => {
      const matchesSearch = !search ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.sku?.toLowerCase().includes(search.toLowerCase())
      const isLowStock = item.track_stock && parseFloat(item.available_stock || '0') <= parseFloat(item.min_stock || '0')

      return matchesSearch && isLowStock
    })
  }, [items.data, search, isLowStockFilter])

  return (
    <AppLayout title="Items">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            </CardHeader>
            <CardContent><p className="text-3xl font-bold">{stats.total}</p></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-orange-600">Low Stock</CardTitle>
            </CardHeader>
            <CardContent><p className="text-3xl font-bold text-orange-600">{stats.lowStock}</p></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Inactive</CardTitle>
            </CardHeader>
            <CardContent><p className="text-3xl font-bold text-gray-500">{stats.inactive}</p></CardContent>
          </Card>
        </div>

        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Items</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm"><Upload size={16} className="mr-1.5" /> Import</Button>
            <Button variant="outline" size="sm"><Download size={16} className="mr-1.5" /> Export</Button>
            <Button onClick={handleAdd}><Plus size={20} className="mr-2" /> Add Item</Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search items..."
              className="pl-10"
            />
          </div>
          <div className="w-48">
            <WarehouseSelector
              value={warehouseFilter}
              onChange={(id) => setWarehouseFilter(id)}
              placeholder="All Warehouses"
            />
          </div>
          <div className="flex gap-1 bg-gray-100 p-1 rounded">
            <button
              onClick={() => {
 setIsLowStockFilter(false); router.get(route('items.index')) 
}}
              className={`px-3 py-1 rounded text-sm font-medium transition ${!isLowStockFilter ? 'bg-white shadow text-gray-900' : 'text-gray-600 hover:text-gray-900'}`}
            >
              All
            </button>
            <button
              onClick={() => {
 setIsLowStockFilter(true); router.get(route('items.index'), { filter: 'low-stock' }) 
}}
              className={`px-3 py-1 rounded text-sm font-medium transition ${isLowStockFilter ? 'bg-orange-500 text-white shadow' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Low Stock
            </button>
          </div>
        </div>

        {/* Items Table */}
        <Card>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Name</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 hidden sm:table-cell">SKU</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 hidden lg:table-cell">Category</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-gray-600 hidden xl:table-cell">Cost</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">Price</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-gray-600 hidden md:table-cell">Stock</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-gray-600 hidden lg:table-cell">Reserved</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">Available</th>
                    <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.length === 0 ? (
                    <tr><td colSpan={9} className="px-4 py-8 text-center text-gray-500">No items found</td></tr>
                  ) : (
                    filteredItems.map((item: Item) => (
                      <tr key={item.id} className="border-t hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">{item.name}</td>
                        <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">{item.sku || '-'}</td>
                        <td className="px-4 py-3 text-gray-600 hidden lg:table-cell">{item.category?.name || '-'}</td>
                        <td className="px-4 py-3 text-right hidden xl:table-cell">{parseFloat(item.cost_price || '0').toFixed(2)}</td>
                        <td className="px-4 py-3 text-right font-medium">{parseFloat(item.selling_price || '0').toFixed(2)}</td>
                        <td className="px-4 py-3 text-right hidden md:table-cell">
                          {item.track_stock ? (
                            <button onClick={() => viewWarehouseStock(item.id)} className="text-blue-600 font-medium hover:underline flex items-center gap-1 ml-auto">
                              {parseFloat(item.current_stock || '0').toFixed(0)}<Warehouse size={14} />
                            </button>
                          ) : <span className="text-gray-400">-</span>}
                        </td>
                        <td className="px-4 py-3 text-right hidden lg:table-cell">
                          {parseFloat(item.reserved_stock || '0') > 0 ? (
                            <button onClick={() => viewReservations(item.id)} className="text-orange-600 font-medium hover:underline flex items-center gap-1 ml-auto">
                              {parseFloat(item.reserved_stock || '0').toFixed(0)}<Eye size={14} />
                            </button>
                          ) : <span className="text-gray-400">0</span>}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className={parseFloat(item.available_stock || '0') <= parseFloat(item.min_stock || '0') ? 'text-red-600 font-medium' : 'text-green-600 font-medium'}>
                            {parseFloat(item.available_stock || '0').toFixed(0)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button onClick={() => handleEdit(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded"><Pencil size={18} /></button>
                          <button onClick={() => setDeleteId(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded ml-1"><Trash2 size={18} /></button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Pagination */}
        {!isLowStockFilter && (
          <Pagination
            currentPage={items.current_page}
            lastPage={items.last_page}
            onPageChange={(page) => router.get(route('items.index'), { ...filters, page }, { preserveState: true })}
          />
        )}

        {/* Item Form Modal */}
        <ItemFormModal
          isOpen={showFormModal}
          onClose={() => {
 setShowFormModal(false); setEditingItem(null) 
}}
          item={editingItem}
          categories={categories}
          warehouses={warehouses}
          onSuccess={() => router.reload()}
        />

        {/* Delete Confirm */}
        <ConfirmModal
          isOpen={!!deleteId}
          onClose={() => setDeleteId(null)}
          onConfirm={handleDelete}
          title="Delete Item"
          message="Are you sure you want to delete this item? This action cannot be undone."
          confirmText="Delete"
          variant="danger"
          processing={deleting}
        />

        {/* Reservations Modal */}
        <Modal isOpen={showReservations} onClose={() => {
 setShowReservations(false); setReservationDetails(null) 
}} title="Stock Reservations" size="lg">
          {loadingReservations ? (
            <div className="flex items-center justify-center py-8"><RefreshCw size={24} className="animate-spin text-blue-600" /></div>
          ) : reservationDetails ? (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gray-50 p-3 rounded text-center">
                  <div className="text-2xl font-bold">{parseFloat(reservationDetails.item.current_stock).toFixed(0)}</div>
                  <div className="text-sm text-gray-500">Current Stock</div>
                </div>
                <div className="bg-orange-50 p-3 rounded text-center">
                  <div className="text-2xl font-bold text-orange-600">{reservationDetails.total_reserved.toFixed(0)}</div>
                  <div className="text-sm text-gray-500">Reserved</div>
                </div>
                <div className="bg-green-50 p-3 rounded text-center">
                  <div className={`text-2xl font-bold ${reservationDetails.available_stock < 0 ? 'text-red-600' : 'text-green-600'}`}>{reservationDetails.available_stock.toFixed(0)}</div>
                  <div className="text-sm text-gray-500">Available</div>
                </div>
              </div>
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left text-sm font-medium text-gray-600">Type</th>
                    <th className="px-3 py-2 text-left text-sm font-medium text-gray-600">Reference</th>
                    <th className="px-3 py-2 text-left text-sm font-medium text-gray-600">Customer</th>
                    <th className="px-3 py-2 text-right text-sm font-medium text-gray-600">Qty</th>
                  </tr>
                </thead>
                <tbody>
                  {reservationDetails.reservations?.map((r: Reservation) => (
                    <tr key={r.id} className="border-t">
                      <td className="px-3 py-2"><Badge>{r.type}</Badge></td>
                      <td className="px-3 py-2">{r.reference_no}</td>
                      <td className="px-3 py-2">{r.customer}</td>
                      <td className="px-3 py-2 text-right">{r.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </Modal>

        {/* Warehouse Stock Modal */}
        <Modal isOpen={showWarehouseStock} onClose={() => {
 setShowWarehouseStock(false); setWarehouseStockDetails(null) 
}} title="Warehouse Stock" size="lg">
          {loadingWarehouseStock ? (
            <div className="flex items-center justify-center py-8"><RefreshCw size={24} className="animate-spin text-blue-600" /></div>
          ) : warehouseStockDetails ? (
            <div className="space-y-4">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left text-sm font-medium text-gray-600">Warehouse</th>
                    <th className="px-3 py-2 text-right text-sm font-medium text-gray-600">Stock</th>
                    <th className="px-3 py-2 text-right text-sm font-medium text-gray-600">Min Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {warehouseStockDetails.warehouses?.map((w: any) => (
                    <tr key={w.warehouse_id} className="border-t">
                      <td className="px-3 py-2">{w.warehouse_name}</td>
                      <td className="px-3 py-2 text-right">{parseFloat(w.current_stock).toFixed(0)}</td>
                      <td className="px-3 py-2 text-right">{parseFloat(w.min_stock).toFixed(0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </Modal>
      </div>
    </AppLayout>
  )
}

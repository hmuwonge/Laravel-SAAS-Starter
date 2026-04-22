'use client'

import { Plus, Pencil, Trash2, Tags } from 'lucide-react'
import { useState } from 'react'
import { ListPageLayout } from '@/components/layout/ListPageLayout'
import { Modal } from '@/components/ui/modal'
import { FormInput, FormLabel } from '@/components/ui/form-elements'
import { ConfirmModal, EmptyState, Pagination } from '@/components/ui'
import { PageLoading } from '@/components/ui/loading-spinner'
import { toast } from '@/components/ui/toast'
import { usePaginatedData } from '@/hooks'

interface Brand { id: string; name: string; slug: string; image_url: string | null }

export default function StockBrandsPage() {
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Brand | null>(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ name: '', slug: '', image_url: '' })
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; id: string | null; name: string }>({ open: false, id: null, name: '' })

  const { data: brands, pagination, loading, search, setSearch, setPage, setPageSize, refresh } = usePaginatedData<Brand>({ endpoint: '/api/brands', entityType: 'brand', storageKey: 'stock-brands-page-size' })

  function openCreate() { setEditing(null); setForm({ name: '', slug: '', image_url: '' }); setShowModal(true) }
  function openEdit(brand: Brand) { setEditing(brand); setForm({ name: brand.name, slug: brand.slug || '', image_url: brand.image_url || '' }); setShowModal(true) }

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true)
    try {
      const res = await fetch(editing ? `/api/brands/${editing.id}` : '/api/brands', { method: editing ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!res.ok) throw new Error('Failed')
      toast.success(editing ? 'Brand updated' : 'Brand created'); setShowModal(false); refresh()
    } catch { toast.error('Failed to save brand') } finally { setSaving(false) }
  }

  async function remove() {
    if (!deleteConfirm.id) return
    try {
      const res = await fetch(`/api/brands/${deleteConfirm.id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('delete failed')
      toast.success('Brand deleted'); refresh()
    } catch { toast.error('Failed to delete brand') } finally { setDeleteConfirm({ open: false, id: null, name: '' }) }
  }

  if (loading && brands.length === 0) return <PageLoading text="Loading brands..." />

  return <ListPageLayout module="Stock" moduleHref="/stock" title="Brands" search={search} setSearch={setSearch} onRefresh={refresh} searchPlaceholder="Search brands..." actionButton={{ label: 'New Brand', onClick: openCreate }}>
    <div className="bg-white dark:bg-gray-800 rounded border dark:border-gray-700 list-container-xl">
      <table className="w-full"><thead className="bg-gray-50 dark:bg-gray-900 table-sticky-header"><tr><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Slug</th><th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th></tr></thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {brands.length === 0 ? <tr><td colSpan={3}><EmptyState icon={<Tags size={24} />} title="No brands yet" description="Create your first brand." action={<button onClick={openCreate} className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm"><Plus size={14} className="inline mr-1" />Add Brand</button>} /></td></tr> : brands.map((brand) => <tr key={brand.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50"><td className="px-4 py-3 font-medium">{brand.name}</td><td className="px-4 py-3 text-gray-600">{brand.slug}</td><td className="px-4 py-3 text-right"><button onClick={() => openEdit(brand)} className="p-1.5 text-gray-500 hover:text-blue-600"><Pencil size={16} /></button><button onClick={() => setDeleteConfirm({ open: true, id: brand.id, name: brand.name })} className="p-1.5 ml-1 text-gray-500 hover:text-red-600"><Trash2 size={16} /></button></td></tr>)}
        </tbody></table>
      <Pagination page={pagination.page} pageSize={pagination.pageSize} total={pagination.total} totalPages={pagination.totalPages} onPageChange={setPage} onPageSizeChange={setPageSize} className="border-t dark:border-gray-700 px-4 pagination-sticky" />
    </div>

    <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Brand' : 'New Brand'}>
      <form onSubmit={submit} className="space-y-3"><div><FormLabel required>Name</FormLabel><FormInput value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div><div><FormLabel>Slug</FormLabel><FormInput value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto from name" /></div><div><FormLabel>Image URL</FormLabel><FormInput value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} /></div><div className="flex justify-end gap-2 pt-2"><button type="button" onClick={() => setShowModal(false)} className="px-3 py-2 border rounded">Cancel</button><button type="submit" disabled={saving} className="px-3 py-2 bg-blue-600 text-white rounded">{saving ? 'Saving...' : 'Save'}</button></div></form>
    </Modal>

    <ConfirmModal isOpen={deleteConfirm.open} onClose={() => setDeleteConfirm({ open: false, id: null, name: '' })} onConfirm={remove} title="Delete Brand" message={`Delete \"${deleteConfirm.name}\"?`} confirmText="Delete" variant="danger" />
  </ListPageLayout>
}

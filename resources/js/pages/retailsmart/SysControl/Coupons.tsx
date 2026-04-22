import { router } from '@inertiajs/react'
import { Select } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import dayjs from 'dayjs'
import { Plus, Edit2, Trash2, Copy, Check, X } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/layouts/admin-layout'
import { Head } from '@inertiajs/react'

interface Props {
  coupons: { data: any[]; links: any[] }
  filters: any
}

export default function CouponsPage({ coupons, filters }: Props) {
  const [showForm, setShowForm] = useState(false)
  const [editingCoupon, setEditingCoupon] = useState<any>(null)
  const [form, setForm] = useState({
    code: '',
    description: '',
    discount_type: 'percentage',
    discount_value: 0,
    max_uses: null as number | null,
    max_uses_per_account: null as number | null,
    valid_from: '',
    valid_until: '',
    is_active: true,
    applicable_tiers: [] as string[],
    min_billing_cycle: '',
  })

  const saveCoupon = () => {
    if (editingCoupon) {
      router.patch(`/admin/coupons/${editingCoupon.id}`, form)
    } else {
      router.post('/admin/coupons', form)
    }

    setShowForm(false)
    setEditingCoupon(null)
    resetForm()
  }

  const resetForm = () => {
    setForm({
      code: '', description: '', discount_type: 'percentage', discount_value: 0,
      max_uses: null, max_uses_per_account: null, valid_from: '', valid_until: '',
      is_active: true, applicable_tiers: [], min_billing_cycle: '',
    })
  }

  const editCoupon = (coupon: any) => {
    setEditingCoupon(coupon)
    setForm({
      code: coupon.code,
      description: coupon.description || '',
      discount_type: coupon.discount_type,
      discount_value: coupon.discount_value,
      max_uses: coupon.max_uses,
      max_uses_per_account: coupon.max_uses_per_account,
      valid_from: coupon.valid_from ? coupon.valid_from.slice(0, 16) : '',
      valid_until: coupon.valid_until ? coupon.valid_until.slice(0, 16) : '',
      is_active: coupon.is_active,
      applicable_tiers: coupon.applicable_tiers || [],
      min_billing_cycle: coupon.min_billing_cycle || '',
    })
    setShowForm(true)
  }

  const deleteCoupon = (id: string) => {
    if (confirm('Delete this coupon code?')) {
      router.delete(`/admin/coupons/${id}`)
    }
  }

  const toggleActive = (id: string) => {
    router.patch(`/admin/coupons/${id}/toggle`)
  }

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    alert('Coupon code copied to clipboard!')
  }

  return (
    <AdminLayout title="Coupon Codes" currentPage="settings">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Coupon Management</h2>
            <p className="text-sm text-gray-500 mt-1">Create and manage discount codes</p>
          </div>
          <button onClick={() => {
 setShowForm(true); setEditingCoupon(null); resetForm() 
}} className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">
            <Plus className="w-4 h-4" /> Create Coupon
          </button>
        </div>

        {/* Coupon Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowForm(false)}>
            <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="p-6 border-b dark:border-gray-700">
                <h3 className="text-xl font-semibold">{editingCoupon ? 'Edit Coupon' : 'Create Coupon'}</h3>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Coupon Code *</label>
                    <Input
                      value={form.code}
                      onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                      className="sys-control-input font-mono"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Discount Type *</label>
                    <Select
                      value={form.discount_type}
                      onChange={(value) => setForm({ ...form, discount_type: value })}
                      options={[
                        { value: 'percentage', label: 'Percentage (%)' },
                        { value: 'fixed', label: 'Fixed Amount ($)' },
                      ]}
                      className="w-full sys-control-select"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Discount Value *</label>
                    <InputNumber
                      value={form.discount_value}
                      onChange={(value) => setForm({ ...form, discount_value: value ?? 0 })}
                      className="w-full sys-control-input"
                      min={0}
                      step={0.01}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Max Uses</label>
                    <InputNumber
                      value={form.max_uses}
                      onChange={(value) => setForm({ ...form, max_uses: value })}
                      className="w-full sys-control-input"
                      min={1}
                      precision={0}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Max Uses Per Account</label>
                    <InputNumber
                      value={form.max_uses_per_account}
                      onChange={(value) => setForm({ ...form, max_uses_per_account: value })}
                      className="w-full sys-control-input"
                      min={1}
                      precision={0}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Min Billing Cycle</label>
                    <Select
                      value={form.min_billing_cycle}
                      onChange={(value) => setForm({ ...form, min_billing_cycle: value })}
                      options={[
                        { value: '', label: 'Any' },
                        { value: 'monthly', label: 'Monthly' },
                        { value: 'yearly', label: 'Yearly' },
                      ]}
                      className="w-full sys-control-select"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Valid From</label>
                    <DatePicker
                      value={form.valid_from ? dayjs(form.valid_from) : null}
                      onChange={(date) => setForm({ ...form, valid_from: date ? date.format('YYYY-MM-DDTHH:mm') : '' })}
                      showTime
                      className="w-full sys-control-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Valid Until</label>
                    <DatePicker
                      value={form.valid_until ? dayjs(form.valid_until) : null}
                      onChange={(date) => setForm({ ...form, valid_until: date ? date.format('YYYY-MM-DDTHH:mm') : '' })}
                      showTime
                      className="w-full sys-control-input"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <Input.TextArea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="sys-control-textarea"
                    rows={2}
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Switch
                    checked={form.is_active}
                    onChange={(checked) => setForm({ ...form, is_active: checked })}
                  />
                  <label className="text-sm font-medium">Active</label>
                </div>
              </div>
              <div className="p-6 border-t dark:border-gray-700 flex justify-end gap-2">
                <button onClick={() => setShowForm(false)} className="px-4 py-2 border rounded">Cancel</button>
                <button onClick={saveCoupon} className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">{editingCoupon ? 'Update' : 'Create'} Coupon</button>
              </div>
            </div>
          </div>
        )}

        {/* Coupons Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Code</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Discount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Uses</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valid Until</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {coupons.data.map((coupon: any) => (
                <tr key={coupon.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <code className="text-sm font-mono bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">{coupon.code}</code>
                      <button onClick={() => copyCode(coupon.code)} className="p-1 hover:text-purple-600" title="Copy"><Copy className="w-3 h-3" /></button>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold">
                    {coupon.discount_type === 'percentage' ? `${coupon.discount_value}%` : `$${coupon.discount_value}`}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {coupon.max_uses ? `${coupon.times_used}/${coupon.max_uses}` : `${coupon.times_used}/∞`}
                    {coupon.max_uses_per_account && <span className="text-xs text-gray-500 block">({coupon.max_uses_per_account} per account)</span>}
                  </td>
                  <td className="px-6 py-4 text-sm">{coupon.valid_until ? new Date(coupon.valid_until).toLocaleDateString() : 'No expiry'}</td>
                  <td className="px-6 py-4">
                    <button onClick={() => toggleActive(coupon.id)} className={`px-2 py-1 text-xs font-medium rounded-full flex items-center gap-1 ${coupon.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                      {coupon.is_active ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                      {coupon.is_active ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => editCoupon(coupon)} className="p-1 hover:text-blue-600" title="Edit"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => deleteCoupon(coupon.id)} className="p-1 hover:text-red-600" title="Delete"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-2">
          {coupons.links.map((link: any, i: number) => (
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

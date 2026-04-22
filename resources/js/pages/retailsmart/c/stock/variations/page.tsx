'use client'

import { Plus, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ListPageLayout } from '@/components/layout/ListPageLayout'
import { FormInput } from '@/components/ui/form-elements'
import { toast } from '@/components/ui/toast'

interface VariationValue { id: string; value: string }
interface Variation { id: string; name: string; slug: string; values: VariationValue[] }

export default function StockVariationsPage() {
  const [items, setItems] = useState<Variation[]>([])
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState('')
  const [valueMap, setValueMap] = useState<Record<string, string>>({})

  async function load() {
    setLoading(true)
    try { const res = await fetch('/api/variations?all=true'); if (res.ok) setItems(await res.json()) } finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  async function createVariation() {
    if (!name.trim()) return
    const res = await fetch('/api/variations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name }) })
    if (res.ok) { setName(''); load(); toast.success('Variation created') } else toast.error('Failed to create variation')
  }

  async function addValue(variationId: string) {
    const value = (valueMap[variationId] || '').trim(); if (!value) return
    const res = await fetch(`/api/variations/${variationId}/values`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ value }) })
    if (res.ok) { setValueMap((prev) => ({ ...prev, [variationId]: '' })); load(); toast.success('Variation value added') } else toast.error('Failed to add value')
  }

  async function removeVariation(id: string) { const res = await fetch(`/api/variations/${id}`, { method: 'DELETE' }); if (res.ok) { load(); toast.success('Variation deleted') } else toast.error('Failed to delete variation') }
  async function removeValue(id: string) { const res = await fetch(`/api/variation-values/${id}`, { method: 'DELETE' }); if (res.ok) { load(); toast.success('Variation value deleted') } else toast.error('Failed to delete value') }

  return <ListPageLayout module="Stock" moduleHref="/stock" title="Variations" search="" setSearch={() => {}} onRefresh={load} hideSearch>
    <div className="bg-white dark:bg-gray-800 rounded border dark:border-gray-700 p-4 space-y-4">
      <div className="flex gap-2"><FormInput placeholder="New variation e.g. Size" value={name} onChange={(e) => setName(e.target.value)} /><button onClick={createVariation} className="px-3 py-2 bg-blue-600 text-white rounded"><Plus size={16} /></button></div>
      {loading ? <div className="text-sm text-gray-500">Loading...</div> : items.map((v) => <div key={v.id} className="border rounded p-3"><div className="flex justify-between items-center mb-2"><div className="font-medium">{v.name}</div><button onClick={() => removeVariation(v.id)} className="text-red-600"><Trash2 size={16} /></button></div><div className="flex flex-wrap gap-2 mb-2">{v.values.map((vv) => <span key={vv.id} className="px-2 py-1 bg-gray-100 rounded text-sm">{vv.value} <button onClick={() => removeValue(vv.id)} className="text-red-500">×</button></span>)}</div><div className="flex gap-2"><FormInput placeholder="Add value" value={valueMap[v.id] || ''} onChange={(e) => setValueMap((prev) => ({ ...prev, [v.id]: e.target.value }))} /><button onClick={() => addValue(v.id)} className="px-2 py-1 border rounded">Add</button></div></div>)}
    </div>
  </ListPageLayout>
}

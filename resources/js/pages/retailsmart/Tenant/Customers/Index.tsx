import { router } from '@inertiajs/react'
import { Plus, Search, Edit2, Trash2, Filter, X } from 'lucide-react'
import { useState } from 'react'
import { CustomerModal } from '@/components/tenant/CustomerModal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DataTable } from '@/components/ui/data-table'
import { Input } from '@/components/ui/input'
import AppLayout from '@/layouts/app-layout'
import type { Customer, CustomerGroup } from '@/types'

interface Props {
  customers: { data: Customer[]; links: any[]; current_page: number; last_page: number }
  groups: CustomerGroup[]
  filters: { search?: string; group_id?: string; status?: string }
  stats: { total: number; active: number; inactive: number }
}

export default function CustomersIndex({ customers, groups, filters, stats }: Props) {
  const [search, setSearch] = useState(filters.search || '')
  const [showModal, setShowModal] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [groupFilter, setGroupFilter] = useState(filters.group_id || '')
  const [statusFilter, setStatusFilter] = useState(filters.status || '')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    router.get(route('customers.index'), { search, group_id: groupFilter, status: statusFilter }, { preserveState: true })
  }

  const clearFilters = () => {
    setSearch('')
    setGroupFilter('')
    setStatusFilter('')
    router.get(route('customers.index'), {}, { preserveState: true })
  }

  const deleteCustomer = (id: string) => {
    if (confirm('Are you sure you want to delete this customer?')) {
      router.delete(route('customers.destroy', id))
    }
  }

  const columns = [
    { key: 'name', label: 'Name', render: (row: Customer) => (
      <div>
        <p className="font-medium">{row.name}</p>
        {row.email && <p className="text-sm text-gray-500">{row.email}</p>}
      </div>
    )},
    { key: 'phone', label: 'Phone' },
    { key: 'group', label: 'Group', render: (row: Customer) => row.group?.name || '-' },
    { key: 'city', label: 'Location', render: (row: Customer) => row.city ? `${row.city}, ${row.country || ''}` : '-' },
    { key: 'status', label: 'Status', render: (row: Customer) => (
      <Badge variant={row.status === 'active' ? 'default' : 'secondary'}>
        {row.status}
      </Badge>
    )},
    { key: 'actions', label: 'Actions', render: (row: Customer) => (
      <div className="flex gap-2">
        <button onClick={() => {
 setEditingCustomer(row); setShowModal(true) 
}} className="p-1 hover:text-blue-600"><Edit2 className="w-4 h-4" /></button>
        <button onClick={() => deleteCustomer(row.id)} className="p-1 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
      </div>
    )},
  ]

  return (
    <AppLayout title="Customers">
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stats.total}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-emerald-600">Active</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-emerald-600">{stats.active}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Inactive</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-500">{stats.inactive}</p>
            </CardContent>
          </Card>
        </div>

        {/* Search & Actions */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <form onSubmit={handleSearch} className="flex-1 flex gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search customers by name, email, or phone..."
                    className="pl-10"
                  />
                </div>
                <Button type="submit">Search</Button>
                <Button type="button" variant="outline" onClick={() => setShowFilters(!showFilters)}>
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
                {(search || groupFilter || statusFilter) && (
                  <Button type="button" variant="ghost" onClick={clearFilters}>
                    <X className="w-4 h-4 mr-2" />
                    Clear
                  </Button>
                )}
              </form>
              <Button onClick={() => {
 setEditingCustomer(null); setShowModal(true) 
}}>
                <Plus className="w-4 h-4 mr-2" />
                Add Customer
              </Button>
            </div>

            {/* Filters */}
            {showFilters && (
              <div className="flex gap-4 mt-4 pt-4 border-t">
                <select value={groupFilter} onChange={(e) => setGroupFilter(e.target.value)} className="px-3 py-2 border rounded">
                  <option value="">All Groups</option>
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 border rounded">
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                <Button onClick={handleSearch}>Apply Filters</Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Customers Table */}
        <Card>
          <CardContent className="pt-6">
            <DataTable
              columns={columns}
              data={customers.data}
              pagination={customers}
              onPaginate={(page) => router.get(route('customers.index'), { ...filters, page }, { preserveState: true })}
            />
          </CardContent>
        </Card>

        {/* Customer Modal */}
        <CustomerModal
          open={showModal}
          onOpenChange={setShowModal}
          customer={editingCustomer}
          groups={groups}
          onSubmit={(data) => {
            if (editingCustomer) {
              router.patch(route('customers.update', editingCustomer.id), data)
            } else {
              router.post(route('customers.store'), data)
            }

            setShowModal(false)
            setEditingCustomer(null)
          }}
        />
      </div>
    </AppLayout>
  )
}

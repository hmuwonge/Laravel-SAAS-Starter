import { Head, Link, router } from '@inertiajs/react'
import { Search, ShoppingCart, Calendar, Filter } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Column } from '@/components/ui/data-table';
import { DataTable } from '@/components/ui/data-table'
import { FormInput, FormSelect } from '@/components/ui/form-elements'
import { PageLoading } from '@/components/ui/loading-spinner'
import { cn } from '@/lib/utils'
import { sales as salesRoute } from '@/routes/tenant'

interface Sale {
    id: string
    invoice_number: string
    customer_name: string | null
    subtotal: number
    tax: number
    discount: number
    grand_total: number
    status: string
    payment_method: string | null
    created_at: string
    updated_at: string
}

interface PaginatedData<T> {
    data: T[]
    current_page: number
    last_page: number
    total: number
    per_page: number
}

interface Props {
    sales: PaginatedData<Sale>
}

export default function SalesIndex({ sales }: Props) {
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('')
    const [dateFrom, setDateFrom] = useState('')
    const [dateTo, setDateTo] = useState('')
    const [page, setPage] = useState(sales?.current_page ?? 1)
    const [pageSize, setPageSize] = useState(sales?.per_page ?? 25)
    const [isLoading, setIsLoading] = useState(false)

    const fetchData = (newPage?: number, newPageSize?: number) => {
        setIsLoading(true)
        const params: Record<string, string> = {}

        if (search) {
params.search = search
}

        if (statusFilter) {
params.status = statusFilter
}

        if (dateFrom) {
params.date_from = dateFrom
}

        if (dateTo) {
params.date_to = dateTo
}

        if (newPage && newPage > 1) {
params.page = String(newPage)
}

        if (newPageSize) {
params.per_page = String(newPageSize)
}

        router.get(salesRoute(), params, {
            preserveState: true,
            preserveScroll: true,
            onBefore: () => setIsLoading(true),
            onFinish: () => setIsLoading(false),
        })
    }

    const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
        completed: 'default',
        pending: 'secondary',
        cancelled: 'destructive',
        refunded: 'outline',
    }

    const columns: Column<Sale>[] = [
        {
            key: 'invoice_number',
            header: 'Invoice',
            accessor: (row) => (
                <div>
                    <p className="font-medium">{row.invoice_number}</p>
                    <p className="text-xs text-muted-foreground">
                        {new Date(row.created_at).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                        })}
                    </p>
                </div>
            ),
            sortable: true,
            minWidth: 160,
        },
        {
            key: 'customer_name',
            header: 'Customer',
            accessor: (row) => (
                <span className="text-sm">
                    {row.customer_name || 'Walk-in Customer'}
                </span>
            ),
            sortable: true,
        },
        {
            key: 'subtotal',
            header: 'Subtotal',
            accessor: (row) => (
                <span className="tabular-nums">
                    ${row.subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
            ),
            className: 'hidden md:table-cell',
        },
        {
            key: 'tax',
            header: 'Tax',
            accessor: (row) => (
                <span className="tabular-nums">
                    ${(row.tax ?? 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
            ),
            className: 'hidden lg:table-cell',
        },
        {
            key: 'grand_total',
            header: 'Grand Total',
            accessor: (row) => (
                <span className="font-semibold tabular-nums">
                    ${row.grand_total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
            ),
            sortable: true,
        },
        {
            key: 'status',
            header: 'Status',
            accessor: (row) => (
                <Badge variant={statusColors[row.status] ?? 'secondary'}>
                    {row.status}
                </Badge>
            ),
        },
    ]

    if (isLoading) {
        return <PageLoading text="Loading sales..." />
    }

    return (
        <>
            <Head title="Sales" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Sales</h1>
                        <p className="text-sm text-muted-foreground">
                            View and manage all sales transactions.
                        </p>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex-1 min-w-[200px]">
                        <FormInput
                            type="text"
                            placeholder="Search invoices..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            leftIcon={<Search size={16} />}
                            inputSize="md"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-muted-foreground" />
                        <FormInput
                            type="date"
                            value={dateFrom}
                            onChange={(e) => setDateFrom(e.target.value)}
                            inputSize="md"
                            className="w-[150px]"
                            placeholder="From"
                        />
                        <span className="text-sm text-muted-foreground">to</span>
                        <FormInput
                            type="date"
                            value={dateTo}
                            onChange={(e) => setDateTo(e.target.value)}
                            inputSize="md"
                            className="w-[150px]"
                            placeholder="To"
                        />
                    </div>
                    <FormSelect
                        value={statusFilter}
                        onChange={(e) => {
                            setStatusFilter(e.target.value)
                            fetchData(1, pageSize)
                        }}
                        selectSize="md"
                        className="w-[150px]"
                    >
                        <option value="">All Status</option>
                        <option value="completed">Completed</option>
                        <option value="pending">Pending</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="refunded">Refunded</option>
                    </FormSelect>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => fetchData(1, pageSize)}
                    >
                        <Filter size={14} />
                        Apply Filters
                    </Button>
                </div>

                {/* Data Table */}
                <DataTable
                    columns={columns}
                    data={sales?.data ?? []}
                    keyField="id"
                    searchable={false}
                    pagination={{
                        page: sales?.current_page ?? 1,
                        pageSize: sales?.per_page ?? 25,
                        total: sales?.total ?? 0,
                        totalPages: sales?.last_page ?? 1,
                    }}
                    onPageChange={(p) => {
                        setPage(p)
                        fetchData(p, pageSize)
                    }}
                    onPageSizeChange={(ps) => {
                        setPageSize(ps)
                        fetchData(1, ps)
                    }}
                    emptyTitle="No sales found"
                    emptyDescription="Sales transactions will appear here."
                />

                {/* Summary */}
                {sales?.total > 0 && (
                    <p className="text-center text-xs text-muted-foreground">
                        Showing {sales?.data?.length} of {sales?.total} sales
                    </p>
                )}
            </div>
        </>
    )
}

SalesIndex.layout = {
    breadcrumbs: [
        {
            title: 'Sales',
            href: salesRoute(),
        },
    ],
}

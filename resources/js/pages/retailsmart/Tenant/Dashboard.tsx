import { Head, Link } from '@inertiajs/react'
import { Package, Users, ShoppingCart, Clock, TrendingUp, DollarSign, Calendar, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { items, sales } from '@/routes/tenant'

interface SaleRecord {
    id: string
    invoice_number: string
    customer_name: string
    total: number
    tax: number
    grand_total: number
    status: string
    created_at: string
}

interface Stats {
    salesToday: number
    customerCount: number
    itemCount: number
    pendingOrders: number
}

interface Props {
    stats: Stats
    recentSales: SaleRecord[]
}

interface StatCardProps {
    title: string
    value: string | number
    icon: React.ReactNode
    trend?: { value: number; isPositive: boolean }
    className?: string
    href?: string
}

function StatCard({ title, value, icon, trend, className, href }: StatCardProps) {
    const Wrapper = href ? Link : 'div'
    const wrapperProps = href ? { href } : {}

    return (
        <Card
            className={cn(
                'transition-shadow hover:shadow-md',
                href && 'cursor-pointer hover:border-primary/50',
                className,
            )}
            {...wrapperProps}
        >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    {title}
                </CardTitle>
                <div className="text-muted-foreground">{icon}</div>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                {trend && (
                    <p className="mt-1 flex items-center gap-1 text-xs">
                        {trend.isPositive ? (
                            <ArrowUpRight size={12} className="text-emerald-600" />
                        ) : (
                            <ArrowDownRight size={12} className="text-red-600" />
                        )}
                        <span
                            className={cn(
                                trend.isPositive ? 'text-emerald-600' : 'text-red-600',
                            )}
                        >
                            {Math.abs(trend.value)}%
                        </span>
                        <span className="text-muted-foreground">vs yesterday</span>
                    </p>
                )}
            </CardContent>
        </Card>
    )
}

export default function TenantDashboard({ stats, recentSales }: Props) {
    return (
        <>
            <Head title="Dashboard" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
                        <p className="text-sm text-muted-foreground">
                            Welcome back. Here is what is happening today.
                        </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar size={14} />
                        <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                </div>

                {/* Stat Cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                        title="Sales Today"
                        value={`$${(stats?.salesToday ?? 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                        icon={<DollarSign size={20} />}
                        trend={{ value: 12.5, isPositive: true }}
                    />
                    <StatCard
                        title="Total Customers"
                        value={stats?.customerCount ?? 0}
                        icon={<Users size={20} />}
                        trend={{ value: 3.2, isPositive: true }}
                        href={items()}
                    />
                    <StatCard
                        title="Total Items"
                        value={stats?.itemCount ?? 0}
                        icon={<Package size={20} />}
                        href={items()}
                    />
                    <StatCard
                        title="Pending Orders"
                        value={stats?.pendingOrders ?? 0}
                        icon={<Clock size={20} />}
                        trend={{ value: 2.1, isPositive: false }}
                    />
                </div>

                {/* Quick Links */}
                <div className="grid gap-4 sm:grid-cols-2">
                    <Link
                        href={items()}
                        className="group flex items-center gap-4 rounded-lg border border-border bg-card p-4 shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Package size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="font-medium">Manage Items</p>
                            <p className="text-sm text-muted-foreground">
                                Add, edit, or organize your inventory
                            </p>
                        </div>
                        <ArrowUpRight
                            size={16}
                            className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </Link>
                    <Link
                        href={sales()}
                        className="group flex items-center gap-4 rounded-lg border border-border bg-card p-4 shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <ShoppingCart size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="font-medium">View Sales</p>
                            <p className="text-sm text-muted-foreground">
                                Track transactions and revenue
                            </p>
                        </div>
                        <ArrowUpRight
                            size={16}
                            className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </Link>
                </div>

                {/* Recent Sales */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0">
                        <div>
                            <CardTitle className="text-base font-medium">
                                Recent Sales
                            </CardTitle>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Latest transactions from your store
                            </p>
                        </div>
                        <Link
                            href={sales()}
                            className="flex items-center gap-1 text-sm text-primary hover:underline"
                        >
                            View all
                            <ArrowUpRight size={14} />
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {recentSales && recentSales.length > 0 ? (
                            <div className="space-y-4">
                                {recentSales.map((sale) => (
                                    <div
                                        key={sale.id}
                                        className="flex items-center justify-between rounded-lg border border-border p-3"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                <ShoppingCart size={16} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium">
                                                    {sale.customer_name || 'Walk-in Customer'}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {sale.invoice_number}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Badge
                                                variant={
                                                    sale.status === 'completed'
                                                        ? 'default'
                                                        : sale.status === 'pending'
                                                          ? 'secondary'
                                                          : 'destructive'
                                                }
                                            >
                                                {sale.status}
                                            </Badge>
                                            <p className="text-sm font-semibold tabular-nums">
                                                $
                                                {(sale.grand_total ?? sale.total ?? 0).toLocaleString(
                                                    'en-US',
                                                    { minimumFractionDigits: 2 },
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <ShoppingCart
                                    size={40}
                                    className="mb-3 text-muted-foreground/50"
                                />
                                <p className="text-sm font-medium text-muted-foreground">
                                    No sales yet
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Your recent sales will appear here
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    )
}

TenantDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
    ],
}

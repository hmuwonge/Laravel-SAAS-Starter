import { Head, Link } from '@inertiajs/react'
import {
    Building2,
    Users,
    Database,
    Activity,
    TrendingUp,
    Clock,
    Server,
    UserPlus,
    ArrowUpRight,
    ArrowDownRight,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface SystemStats {
    totalTenants: number
    totalUsers: number
    totalSales: number
    activeTenants: number
    systemHealth: 'healthy' | 'degraded' | 'critical'
    uptime: string
    databaseSize: string
    storageUsed: string
}

interface RecentTenant {
    id: string
    name: string
    slug: string
    email: string
    plan_name: string | null
    created_at: string
    status: string
}

interface Props {
    stats: SystemStats
    recentTenants: RecentTenant[]
}

interface StatCardProps {
    title: string
    value: string | number
    icon: React.ReactNode
    trend?: { value: number; isPositive: boolean }
    className?: string
}

function StatCard({ title, value, icon, trend, className }: StatCardProps) {
    return (
        <Card className={cn('transition-shadow hover:shadow-md', className)}>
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
                        <span className="text-muted-foreground">vs last week</span>
                    </p>
                )}
            </CardContent>
        </Card>
    )
}

export default function AdminDashboard({ stats, recentTenants }: Props) {
    const healthColors: Record<string, string> = {
        healthy: 'text-emerald-600',
        degraded: 'text-amber-600',
        critical: 'text-red-600',
    }

    const healthBadges: Record<string, 'default' | 'secondary' | 'destructive'> = {
        healthy: 'default',
        degraded: 'secondary',
        critical: 'destructive',
    }

    return (
        <>
            <Head title="Admin Dashboard" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Admin Dashboard
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            System overview and tenant management.
                        </p>
                    </div>
                    <Badge
                        variant={healthBadges[stats?.systemHealth ?? 'healthy'] ?? 'secondary'}
                        className="flex items-center gap-1.5 px-3 py-1"
                    >
                        <Activity size={12} />
                        {(stats?.systemHealth ?? 'healthy').charAt(0).toUpperCase() +
                            (stats?.systemHealth ?? 'healthy').slice(1)}
                    </Badge>
                </div>

                {/* Stats Grid */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                        title="Total Tenants"
                        value={stats?.totalTenants ?? 0}
                        icon={<Building2 size={20} />}
                        trend={{ value: 8.3, isPositive: true }}
                    />
                    <StatCard
                        title="Active Tenants"
                        value={stats?.activeTenants ?? 0}
                        icon={<Server size={20} />}
                    />
                    <StatCard
                        title="Total Users"
                        value={stats?.totalUsers?.toLocaleString() ?? 0}
                        icon={<Users size={20} />}
                        trend={{ value: 12.1, isPositive: true }}
                    />
                    <StatCard
                        title="Total Sales (All Tenants)"
                        value={
                            stats?.totalSales
                                ? `$${stats.totalSales.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
                                : '$0'
                        }
                        icon={<TrendingUp size={20} />}
                        trend={{ value: 5.7, isPositive: true }}
                    />
                </div>

                {/* System Health */}
                <div className="grid gap-4 sm:grid-cols-3">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium">
                                System Uptime
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats?.uptime ?? '99.9%'}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Last 30 days
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium">
                                Database Size
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats?.databaseSize ?? '0 MB'}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Total storage
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium">
                                Storage Used
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {stats?.storageUsed ?? '0 GB'}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                File storage
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Tenants */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">
                            Recent Tenant Signups
                        </CardTitle>
                        <CardDescription>
                            Latest companies that have joined the platform.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {recentTenants && recentTenants.length > 0 ? (
                            <div className="space-y-3">
                                {recentTenants.map((tenant) => (
                                    <div
                                        key={tenant.id}
                                        className="flex items-center justify-between rounded-lg border border-border p-3"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                <UserPlus size={16} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium">
                                                    {tenant.name}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {tenant.slug} &middot;{' '}
                                                    {tenant.email}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {tenant.plan_name && (
                                                <Badge variant="outline">
                                                    {tenant.plan_name}
                                                </Badge>
                                            )}
                                            <Badge
                                                variant={
                                                    tenant.status === 'active'
                                                        ? 'default'
                                                        : 'secondary'
                                                }
                                            >
                                                {tenant.status}
                                            </Badge>
                                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                <Clock size={12} />
                                                {new Date(
                                                    tenant.created_at,
                                                ).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <Building2
                                    size={40}
                                    className="mb-3 text-muted-foreground/50"
                                />
                                <p className="text-sm font-medium text-muted-foreground">
                                    No tenants yet
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    New tenant signups will appear here.
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Quick Actions</CardTitle>
                        <CardDescription>
                            Common administrative tasks.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            <button
                                type="button"
                                className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 text-center transition-colors hover:bg-accent hover:text-accent-foreground"
                            >
                                <Database size={24} className="text-muted-foreground" />
                                <span className="text-sm font-medium">
                                    View All Tenants
                                </span>
                            </button>
                            <button
                                type="button"
                                className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 text-center transition-colors hover:bg-accent hover:text-accent-foreground"
                            >
                                <Users size={24} className="text-muted-foreground" />
                                <span className="text-sm font-medium">
                                    Manage Users
                                </span>
                            </button>
                            <button
                                type="button"
                                className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 text-center transition-colors hover:bg-accent hover:text-accent-foreground"
                            >
                                <Server size={24} className="text-muted-foreground" />
                                <span className="text-sm font-medium">
                                    System Settings
                                </span>
                            </button>
                            <button
                                type="button"
                                className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 text-center transition-colors hover:bg-accent hover:text-accent-foreground"
                            >
                                <Activity size={24} className="text-muted-foreground" />
                                <span className="text-sm font-medium">
                                    View Logs
                                </span>
                            </button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    )
}

AdminDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Admin',
            href: '/admin',
        },
    ],
}

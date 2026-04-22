import { Head, Link } from '@inertiajs/react'
import { Building2, Users, CreditCard, ArrowUpRight, Shield, Calendar, DollarSign, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface Tenant {
    id: string
    name: string
    slug: string
    domain: string | null
    status: string
    created_at: string
    plan_name: string | null
}

interface Subscription {
    id: string
    plan_name: string
    status: string
    current_period_start: string
    current_period_end: string
    amount: number
    currency: string
    trial_ends_at: string | null
    cancel_at_period_end: boolean
}

interface Account {
    id: string
    name: string
    email: string
    created_at: string
    is_super_admin: boolean
}

interface Props {
    account: Account
    tenants: Tenant[]
    subscription: Subscription | null
}

export default function AccountIndex({ account, tenants, subscription }: Props) {
    return (
        <>
            <Head title="Account" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Account
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Manage your account, tenants, and subscription.
                        </p>
                    </div>
                    <Button variant="outline" asChild>
                        <a href="/account/plans">
                            <CreditCard size={16} />
                            View Plans
                        </a>
                    </Button>
                </div>

                {/* Account Overview */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Account Name
                            </CardTitle>
                            <Users size={16} className="text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-lg font-semibold">
                                {account?.name ?? 'N/A'}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {account?.email}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total Tenants
                            </CardTitle>
                            <Building2 size={16} className="text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {tenants?.length ?? 0}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Active companies
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Current Plan
                            </CardTitle>
                            <CreditCard size={16} className="text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-lg font-semibold">
                                {subscription?.plan_name ?? 'Free'}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {subscription
                                    ? `$${subscription.amount}/${subscription.currency}`
                                    : 'No active subscription'}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Subscription Details */}
                {subscription && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Subscription Details
                            </CardTitle>
                            <CardDescription>
                                Your current billing information and plan details.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                <div className="rounded-lg border border-border p-3">
                                    <p className="text-xs font-medium text-muted-foreground">
                                        Status
                                    </p>
                                    <div className="mt-1 flex items-center gap-2">
                                        <Badge
                                            variant={
                                                subscription.status === 'active'
                                                    ? 'default'
                                                    : 'secondary'
                                            }
                                        >
                                            {subscription.status}
                                        </Badge>
                                    </div>
                                </div>
                                <div className="rounded-lg border border-border p-3">
                                    <p className="text-xs font-medium text-muted-foreground">
                                        Billing Period
                                    </p>
                                    <p className="mt-1 text-sm font-medium">
                                        {subscription.current_period_start
                                            ? new Date(
                                                  subscription.current_period_start,
                                              ).toLocaleDateString('en-US', {
                                                  month: 'short',
                                                  day: 'numeric',
                                              })
                                            : 'N/A'}{' '}
                                        -{' '}
                                        {subscription.current_period_end
                                            ? new Date(
                                                  subscription.current_period_end,
                                              ).toLocaleDateString('en-US', {
                                                  month: 'short',
                                                  day: 'numeric',
                                                  year: 'numeric',
                                              })
                                            : 'N/A'}
                                    </p>
                                </div>
                                <div className="rounded-lg border border-border p-3">
                                    <p className="text-xs font-medium text-muted-foreground">
                                        Amount
                                    </p>
                                    <p className="mt-1 text-lg font-semibold tabular-nums">
                                        $
                                        {subscription.amount.toLocaleString('en-US', {
                                            minimumFractionDigits: 2,
                                        })}
                                    </p>
                                </div>
                                <div className="rounded-lg border border-border p-3">
                                    <p className="text-xs font-medium text-muted-foreground">
                                        Auto-renewal
                                    </p>
                                    <p className="mt-1 text-sm font-medium">
                                        {subscription.cancel_at_period_end
                                            ? 'Cancels at period end'
                                            : 'Enabled'}
                                    </p>
                                </div>
                            </div>
                            <div className="mt-4">
                                <Button variant="outline" size="sm" asChild>
                                    <Link href="/account/plans">
                                        <ArrowUpRight size={14} />
                                        Upgrade or Downgrade
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Tenants List */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">
                            Companies & Tenants
                        </CardTitle>
                        <CardDescription>
                            All the companies under your account.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {tenants && tenants.length > 0 ? (
                            <div className="space-y-3">
                                {tenants.map((tenant) => (
                                    <div
                                        key={tenant.id}
                                        className="flex items-center justify-between rounded-lg border border-border p-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                <Building2 size={20} />
                                            </div>
                                            <div>
                                                <p className="font-medium">
                                                    {tenant.name}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {tenant.slug}
                                                    {tenant.plan_name && (
                                                        <>
                                                            {' '}
                                                            &middot; {tenant.plan_name}
                                                        </>
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Badge
                                                variant={
                                                    tenant.status === 'active'
                                                        ? 'default'
                                                        : 'secondary'
                                                }
                                            >
                                                {tenant.status}
                                            </Badge>
                                            <a
                                                href={`https://${tenant.slug}.${typeof window !== 'undefined' ? window.location.hostname.split('.').slice(-2).join('.') : 'retailsmart.com'}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-muted-foreground hover:text-primary transition-colors"
                                            >
                                                <ExternalLink size={16} />
                                            </a>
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
                                    No companies yet
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Create your first company to get started.
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Super Admin Access */}
                {account?.is_super_admin && (
                    <Card className="border-primary/20 bg-primary/5">
                        <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2">
                                <Shield size={18} />
                                Super Admin Access
                            </CardTitle>
                            <CardDescription>
                                You have super admin privileges. Access the admin dashboard.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button asChild>
                                <Link href="/admin">
                                    <ExternalLink size={16} />
                                    Go to Admin Dashboard
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    )
}

AccountIndex.layout = {
    breadcrumbs: [
        {
            title: 'Account',
            href: '/account',
        },
    ],
}

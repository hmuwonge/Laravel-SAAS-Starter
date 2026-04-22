import { Head, Link, router } from '@inertiajs/react'
import { Check, CreditCard, ArrowLeft, Sparkles } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { dashboard as dashboardRoute } from '@/routes/account'

interface PricingTier {
    id: string
    name: string
    description: string
    price: number
    currency: string
    interval: 'month' | 'year'
    features: string[]
    is_popular?: boolean
    limits?: {
        tenants: number | null
        users: number | null
        storage: string | null
    }
}

interface Props {
    currentPlan: {
        id: string
        name: string
        price: number
        interval: string
    } | null
    availablePlans: PricingTier[]
    prorationInfo?: {
        enabled: boolean
        description: string
    }
}

export default function AccountPlans({ currentPlan, availablePlans, prorationInfo }: Props) {
    const handleSelectPlan = (planId: string) => {
        router.post('/account/plans/change', {
            plan_id: planId,
        }, {
            preserveScroll: true,
        })
    }

    return (
        <>
            <Head title="Plans & Billing" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href={dashboardRoute()}>
                            <ArrowLeft size={18} />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Plans & Billing
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Choose the plan that works best for your business.
                        </p>
                    </div>
                </div>

                {/* Current Plan */}
                {currentPlan && (
                    <Card className="border-primary/20 bg-primary/5">
                        <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2">
                                <CreditCard size={18} />
                                Current Plan
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex items-center justify-between">
                            <div>
                                <p className="text-lg font-semibold">
                                    {currentPlan.name}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    ${currentPlan.price}/{currentPlan.interval}
                                </p>
                            </div>
                            <Badge>Active</Badge>
                        </CardContent>
                    </Card>
                )}

                {/* Proration Info */}
                {prorationInfo?.enabled && (
                    <Alert>
                        <Sparkles size={16} />
                        <AlertTitle>Billing Proration</AlertTitle>
                        <AlertDescription>
                            {prorationInfo.description ??
                                'When you change plans, we will prorate the difference and charge or credit your account accordingly.'}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Available Plans */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {availablePlans?.map((plan) => {
                        const isCurrentPlan = currentPlan?.id === plan.id
                        const isUpgrade = currentPlan
                            ? plan.price > currentPlan.price
                            : false

                        return (
                            <Card
                                key={plan.id}
                                className={cn(
                                    'relative flex flex-col',
                                    plan.is_popular &&
                                        'border-primary shadow-md ring-1 ring-primary',
                                    isCurrentPlan && 'border-primary/50',
                                )}
                            >
                                {plan.is_popular && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                        <Badge className="bg-primary text-primary-foreground">
                                            Most Popular
                                        </Badge>
                                    </div>
                                )}
                                {isCurrentPlan && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                        <Badge variant="outline" className="bg-background">
                                            Current Plan
                                        </Badge>
                                    </div>
                                )}

                                <CardHeader>
                                    <CardTitle className="text-lg">
                                        {plan.name}
                                    </CardTitle>
                                    <CardDescription>
                                        {plan.description}
                                    </CardDescription>
                                    <div className="mt-2">
                                        <span className="text-3xl font-bold">
                                            ${plan.price}
                                        </span>
                                        <span className="text-muted-foreground ml-1">
                                            /{plan.interval}
                                        </span>
                                    </div>
                                </CardHeader>

                                <CardContent className="flex-1">
                                    {plan.limits && (
                                        <div className="mb-4 flex flex-wrap gap-2">
                                            {plan.limits.tenants !== undefined && (
                                                <Badge variant="secondary">
                                                    {plan.limits.tenants === null
                                                        ? 'Unlimited'
                                                        : `${plan.limits.tenants} tenants`}
                                                </Badge>
                                            )}
                                            {plan.limits.users !== undefined && (
                                                <Badge variant="secondary">
                                                    {plan.limits.users === null
                                                        ? 'Unlimited'
                                                        : `${plan.limits.users} users`}
                                                </Badge>
                                            )}
                                        </div>
                                    )}
                                    <ul className="space-y-2">
                                        {plan.features?.map((feature, idx) => (
                                            <li key={idx} className="flex items-start gap-2 text-sm">
                                                <Check
                                                    size={16}
                                                    className="mt-0.5 shrink-0 text-emerald-600"
                                                />
                                                <span className="text-muted-foreground">
                                                    {feature}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>

                                <CardFooter>
                                    {isCurrentPlan ? (
                                        <Button
                                            className="w-full"
                                            variant="outline"
                                            disabled
                                        >
                                            Current Plan
                                        </Button>
                                    ) : (
                                        <Button
                                            className="w-full"
                                            variant={
                                                isUpgrade ? 'default' : 'outline'
                                            }
                                            onClick={() =>
                                                handleSelectPlan(plan.id)
                                            }
                                        >
                                            {isUpgrade ? 'Upgrade' : 'Downgrade'}
                                        </Button>
                                    )}
                                </CardFooter>
                            </Card>
                        )
                    })}
                </div>

                {/* Empty state */}
                {(!availablePlans || availablePlans.length === 0) && (
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                            <CreditCard
                                size={40}
                                className="mb-3 text-muted-foreground/50"
                            />
                            <p className="text-sm font-medium text-muted-foreground">
                                No plans available
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Pricing plans will appear here when configured.
                            </p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    )
}

AccountPlans.layout = {
    breadcrumbs: [
        {
            title: 'Account',
            href: dashboardRoute(),
        },
        {
            title: 'Plans',
            href: '/account/plans',
        },
    ],
}

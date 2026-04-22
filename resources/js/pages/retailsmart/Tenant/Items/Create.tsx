import { Head, Link, router, useForm } from '@inertiajs/react'
import { Plus, X, Package, DollarSign, Tag, Hash } from 'lucide-react'
import { useState } from 'react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import {
    FormInput,
    FormSelect,
    FormTextarea,
    FormLabel,
    FormField,
    FormSection,
    FormActions,
} from '@/components/ui/form-elements'
import { cn } from '@/lib/utils'
import { items as itemsRoute } from '@/routes/tenant'

interface Category {
    id: string
    name: string
    slug: string
}

interface Variant {
    id: string
    name: string
    value: string
    price_adjustment: number
}

interface Props {
    categories: Category[]
    errors?: Record<string, string>
}

export default function ItemsCreate({ categories, errors: pageErrors }: Props) {
    const [variants, setVariants] = useState<Variant[]>([])
    const [showVariants, setShowVariants] = useState(false)

    const { data, setData, post, processing, errors, recentlySuccessful } =
        useForm({
            name: '',
            sku: '',
            category_id: '',
            description: '',
            price: '',
            cost_price: '',
            stock: '',
            status: 'active',
            tax_rate: '',
            barcode: '',
            min_stock: '0',
        })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        post('/items', {
            preserveScroll: true,
            onSuccess: () => {
                router.visit(itemsRoute())
            },
        })
    }

    const addVariant = () => {
        setVariants([
            ...variants,
            {
                id: crypto.randomUUID(),
                name: '',
                value: '',
                price_adjustment: 0,
            },
        ])
    }

    const removeVariant = (id: string) => {
        setVariants(variants.filter((v) => v.id !== id))
    }

    const updateVariant = (id: string, field: keyof Variant, value: string | number) => {
        setVariants(
            variants.map((v) => (v.id === id ? { ...v, [field]: value } : v)),
        )
    }

    return (
        <>
            <Head title="Add New Item" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Add New Item
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Create a new inventory item with pricing and stock details.
                        </p>
                    </div>
                    <Button variant="outline" asChild>
                        <Link href={itemsRoute()}>Cancel</Link>
                    </Button>
                </div>

                {/* Page-level errors */}
                {pageErrors && Object.keys(pageErrors).length > 0 && (
                    <Alert variant="destructive">
                        <AlertTitle>Validation Error</AlertTitle>
                        <AlertDescription>
                            Please check the form for errors and try again.
                        </AlertDescription>
                    </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 lg:grid-cols-3">
                        {/* Main Details */}
                        <div className="lg:col-span-2">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">
                                        Item Details
                                    </CardTitle>
                                    <CardDescription>
                                        Basic information about the item.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <FormSection columns={2}>
                                        <FormField
                                            label="Item Name"
                                            required
                                            error={errors.name}
                                        >
                                            <FormInput
                                                type="text"
                                                value={data.name}
                                                onChange={(e) =>
                                                    setData('name', e.target.value)
                                                }
                                                placeholder="Enter item name"
                                                error={!!errors.name}
                                                leftIcon={<Package size={16} />}
                                            />
                                        </FormField>
                                        <FormField
                                            label="SKU"
                                            required
                                            error={errors.sku}
                                        >
                                            <FormInput
                                                type="text"
                                                value={data.sku}
                                                onChange={(e) =>
                                                    setData('sku', e.target.value.toUpperCase())
                                                }
                                                placeholder="e.g., ABC-001"
                                                error={!!errors.sku}
                                                leftIcon={<Tag size={16} />}
                                            />
                                        </FormField>
                                        <FormField
                                            label="Category"
                                            error={errors.category_id}
                                        >
                                            <FormSelect
                                                value={data.category_id}
                                                onChange={(e) =>
                                                    setData('category_id', e.target.value)
                                                }
                                                error={!!errors.category_id}
                                            >
                                                <option value="">
                                                    Select category
                                                </option>
                                                {categories?.map((cat) => (
                                                    <option key={cat.id} value={cat.id}>
                                                        {cat.name}
                                                    </option>
                                                ))}
                                            </FormSelect>
                                        </FormField>
                                        <FormField
                                            label="Barcode"
                                            optional
                                            error={errors.barcode}
                                        >
                                            <FormInput
                                                type="text"
                                                value={data.barcode}
                                                onChange={(e) =>
                                                    setData('barcode', e.target.value)
                                                }
                                                placeholder="e.g., 123456789012"
                                                error={!!errors.barcode}
                                                leftIcon={<Hash size={16} />}
                                            />
                                        </FormField>
                                    </FormSection>
                                    <div className="mt-4">
                                        <FormField
                                            label="Description"
                                            optional
                                        >
                                            <FormTextarea
                                                value={data.description}
                                                onChange={(e) =>
                                                    setData('description', e.target.value)
                                                }
                                                placeholder="Optional description for this item..."
                                                rows={3}
                                            />
                                        </FormField>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Variants Section */}
                            <Card className="mt-6">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                                    <div>
                                        <CardTitle className="text-base">
                                            Variants
                                        </CardTitle>
                                        <CardDescription>
                                            Add variants like size, color, or other options.
                                        </CardDescription>
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setShowVariants(!showVariants)}
                                    >
                                        {showVariants ? (
                                            'Hide Variants'
                                        ) : (
                                            <>
                                                <Plus size={14} />
                                                Add Variant
                                            </>
                                        )}
                                    </Button>
                                </CardHeader>
                                {showVariants && (
                                    <CardContent>
                                        {variants.length === 0 ? (
                                            <div className="py-8 text-center">
                                                <p className="text-sm text-muted-foreground">
                                                    No variants added yet.
                                                </p>
                                                <Button
                                                    type="button"
                                                    variant="link"
                                                    onClick={addVariant}
                                                    className="mt-2"
                                                >
                                                    <Plus size={14} />
                                                    Add your first variant
                                                </Button>
                                            </div>
                                        ) : (
                                            <div className="space-y-3">
                                                {variants.map((variant) => (
                                                    <div
                                                        key={variant.id}
                                                        className="flex items-end gap-3 rounded-lg border border-border p-3"
                                                    >
                                                        <FormField
                                                            label="Name"
                                                            className="flex-1"
                                                        >
                                                            <FormInput
                                                                type="text"
                                                                value={variant.name}
                                                                onChange={(e) =>
                                                                    updateVariant(
                                                                        variant.id,
                                                                        'name',
                                                                        e.target.value,
                                                                    )
                                                                }
                                                                placeholder="e.g., Size"
                                                            />
                                                        </FormField>
                                                        <FormField
                                                            label="Value"
                                                            className="flex-1"
                                                        >
                                                            <FormInput
                                                                type="text"
                                                                value={variant.value}
                                                                onChange={(e) =>
                                                                    updateVariant(
                                                                        variant.id,
                                                                        'value',
                                                                        e.target.value,
                                                                    )
                                                                }
                                                                placeholder="e.g., Large"
                                                            />
                                                        </FormField>
                                                        <FormField
                                                            label="Price Adjustment"
                                                            className="w-[140px]"
                                                        >
                                                            <FormInput
                                                                type="number"
                                                                value={variant.price_adjustment}
                                                                onChange={(e) =>
                                                                    updateVariant(
                                                                        variant.id,
                                                                        'price_adjustment',
                                                                        parseFloat(e.target.value) || 0,
                                                                    )
                                                                }
                                                                step="0.01"
                                                            />
                                                        </FormField>
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() =>
                                                                removeVariant(variant.id)
                                                            }
                                                            className="mb-0.5"
                                                        >
                                                            <X size={16} />
                                                        </Button>
                                                    </div>
                                                ))}
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={addVariant}
                                                >
                                                    <Plus size={14} />
                                                    Add Another Variant
                                                </Button>
                                            </div>
                                        )}
                                    </CardContent>
                                )}
                            </Card>
                        </div>

                        {/* Sidebar - Pricing & Stock */}
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">
                                        Pricing
                                    </CardTitle>
                                    <CardDescription>
                                        Set the selling and cost prices.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <FormField
                                        label="Selling Price"
                                        required
                                        error={errors.price}
                                    >
                                        <FormInput
                                            type="number"
                                            value={data.price}
                                            onChange={(e) =>
                                                setData('price', e.target.value)
                                            }
                                            placeholder="0.00"
                                            step="0.01"
                                            error={!!errors.price}
                                            leftIcon={<DollarSign size={16} />}
                                        />
                                    </FormField>
                                    <FormField
                                        label="Cost Price"
                                        optional
                                        error={errors.cost_price}
                                    >
                                        <FormInput
                                            type="number"
                                            value={data.cost_price}
                                            onChange={(e) =>
                                                setData('cost_price', e.target.value)
                                            }
                                            placeholder="0.00"
                                            step="0.01"
                                            error={!!errors.cost_price}
                                            leftIcon={<DollarSign size={16} />}
                                        />
                                    </FormField>
                                    <FormField
                                        label="Tax Rate (%)"
                                        optional
                                        error={errors.tax_rate}
                                    >
                                        <FormInput
                                            type="number"
                                            value={data.tax_rate}
                                            onChange={(e) =>
                                                setData('tax_rate', e.target.value)
                                            }
                                            placeholder="0"
                                            step="0.01"
                                            error={!!errors.tax_rate}
                                        />
                                    </FormField>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-base">
                                        Stock & Status
                                    </CardTitle>
                                    <CardDescription>
                                        Inventory quantity and visibility.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <FormField
                                        label="Initial Stock"
                                        error={errors.stock}
                                    >
                                        <FormInput
                                            type="number"
                                            value={data.stock}
                                            onChange={(e) =>
                                                setData('stock', e.target.value)
                                            }
                                            placeholder="0"
                                            error={!!errors.stock}
                                        />
                                    </FormField>
                                    <FormField
                                        label="Minimum Stock Alert"
                                        optional
                                    >
                                        <FormInput
                                            type="number"
                                            value={data.min_stock}
                                            onChange={(e) =>
                                                setData('min_stock', e.target.value)
                                            }
                                            placeholder="0"
                                        />
                                    </FormField>
                                    <FormField
                                        label="Status"
                                        error={errors.status}
                                    >
                                        <FormSelect
                                            value={data.status}
                                            onChange={(e) =>
                                                setData('status', e.target.value)
                                            }
                                            error={!!errors.status}
                                        >
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                        </FormSelect>
                                    </FormField>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Actions */}
                    <Card>
                        <FormActions align="right">
                            <Button variant="outline" asChild type="button">
                                <Link href={itemsRoute()}>Cancel</Link>
                            </Button>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Creating...' : 'Create Item'}
                            </Button>
                        </FormActions>
                    </Card>
                </form>
            </div>
        </>
    )
}

ItemsCreate.layout = {
    breadcrumbs: [
        {
            title: 'Items',
            href: itemsRoute(),
        },
        {
            title: 'Add New',
            href: '/items/create',
        },
    ],
}

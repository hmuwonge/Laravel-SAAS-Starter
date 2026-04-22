import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Search, MoreHorizontal, Trash2, Eye } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

interface PageProps {
    sales: {
        data: any[];
        links: any[];
        meta: any;
    };
    customers: any[];
}

export default function SalesIndex({ sales, customers }: PageProps) {
    return (
        <AppLayout>
            <Head title="Sales" />
            
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Sales</h1>
                        <p className="text-muted-foreground">Manage your sales transactions</p>
                    </div>
                    <Link href={route('sales.create')}>
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            New Sale
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>All Sales</CardTitle>
                            <div className="relative">
                                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search sales..."
                                    className="pl-8 w-64"
                                />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-md border">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b bg-muted/50">
                                        <th className="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                                            Invoice #
                                        </th>
                                        <th className="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                                            Date
                                        </th>
                                        <th className="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                                            Customer
                                        </th>
                                        <th className="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                                            Total
                                        </th>
                                        <th className="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                                            Status
                                        </th>
                                        <th className="h-10 px-4 text-right align-middle font-medium text-muted-foreground">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sales.data.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="h-24 text-center text-muted-foreground">
                                                No sales found
                                            </td>
                                        </tr>
                                    ) : (
                                        sales.data.map((sale: any) => (
                                            <tr key={sale.id} className="border-b hover:bg-muted/50">
                                                <td className="p-4 align-middle font-mono text-sm">
                                                    {sale.invoice_number || `INV-${sale.id}`}
                                                </td>
                                                <td className="p-4 align-middle text-muted-foreground">
                                                    {new Date(sale.sale_date).toLocaleDateString()}
                                                </td>
                                                <td className="p-4 align-middle">
                                                    {sale.customer?.name || 'Walk-in'}
                                                </td>
                                                <td className="p-4 align-middle font-medium">
                                                    ${sale.total}
                                                </td>
                                                <td className="p-4 align-middle">
                                                    <Badge variant={sale.status === 'completed' ? 'default' : 'secondary'}>
                                                        {sale.status}
                                                    </Badge>
                                                </td>
                                                <td className="p-4 align-middle text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon">
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuItem asChild>
                                                                <Link href={route('sales.show', sale.id)}>
                                                                    <Eye className="h-4 w-4 mr-2" />
                                                                    View
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem
                                                                onClick={() => {
                                                                    if (confirm('Are you sure?')) {
                                                                        router.delete(route('sales.destroy', sale.id));
                                                                    }
                                                                }}
                                                                className="text-destructive"
                                                            >
                                                                <Trash2 className="h-4 w-4 mr-2" />
                                                                Delete
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}

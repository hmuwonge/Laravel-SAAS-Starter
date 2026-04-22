import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Search, MoreHorizontal, Edit, Trash2 } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Customer } from '@/types';

interface PageProps {
    customers: {
        data: Customer[];
        links: any[];
        meta: any;
    };
}

export default function CustomersIndex({ customers }: PageProps) {
    return (
        <AppLayout>
            <Head title="Customers" />
            
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Customers</h1>
                        <p className="text-muted-foreground">Manage your customers</p>
                    </div>
                    <Link href={route('customers.create')}>
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Add Customer
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>All Customers</CardTitle>
                            <div className="relative">
                                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search customers..."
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
                                            Name
                                        </th>
                                        <th className="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                                            Email
                                        </th>
                                        <th className="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                                            Phone
                                        </th>
                                        <th className="h-10 px-4 text-left align-middle font-medium text-muted-foreground">
                                            Tax Number
                                        </th>
                                        <th className="h-10 px-4 text-right align-middle font-medium text-muted-foreground">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {customers.data.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="h-24 text-center text-muted-foreground">
                                                No customers found
                                            </td>
                                        </tr>
                                    ) : (
                                        customers.data.map((customer: Customer) => (
                                            <tr key={customer.id} className="border-b hover:bg-muted/50">
                                                <td className="p-4 align-middle font-medium">
                                                    <Link href={route('customers.show', customer.id)}>
                                                        {customer.name}
                                                    </Link>
                                                </td>
                                                <td className="p-4 align-middle text-muted-foreground">
                                                    {customer.email || '-'}
                                                </td>
                                                <td className="p-4 align-middle text-muted-foreground">
                                                    {customer.phone || '-'}
                                                </td>
                                                <td className="p-4 align-middle text-muted-foreground">
                                                    {customer.tax_number || '-'}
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
                                                                <Link href={route('customers.show', customer.id)}>
                                                                    View
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem asChild>
                                                                <Link href={route('customers.edit', customer.id)}>
                                                                    <Edit className="h-4 w-4 mr-2" />
                                                                    Edit
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem
                                                                onClick={() => {
                                                                    if (confirm('Are you sure?')) {
                                                                        router.delete(route('customers.destroy', customer.id));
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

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

interface PageProps {
    suppliers: {
        data: any[];
        links: any[];
        meta: any;
    };
}

export default function SuppliersIndex({ suppliers }: PageProps) {
    return (
        <AppLayout>
            <Head title="Suppliers" />
            
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Suppliers</h1>
                        <p className="text-muted-foreground">Manage your suppliers</p>
                    </div>
                    <Link href={route('suppliers.create')}>
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Add Supplier
                        </Button>
                    </Link>
                </div>

                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>All Suppliers</CardTitle>
                            <div className="relative">
                                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search suppliers..."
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
                                            Address
                                        </th>
                                        <th className="h-10 px-4 text-right align-middle font-medium text-muted-foreground">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {suppliers.data.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="h-24 text-center text-muted-foreground">
                                                No suppliers found
                                            </td>
                                        </tr>
                                    ) : (
                                        suppliers.data.map((supplier: any) => (
                                            <tr key={supplier.id} className="border-b hover:bg-muted/50">
                                                <td className="p-4 align-middle font-medium">
                                                    <Link href={route('suppliers.show', supplier.id)}>
                                                        {supplier.name}
                                                    </Link>
                                                </td>
                                                <td className="p-4 align-middle text-muted-foreground">
                                                    {supplier.email || '-'}
                                                </td>
                                                <td className="p-4 align-middle text-muted-foreground">
                                                    {supplier.phone || '-'}
                                                </td>
                                                <td className="p-4 align-middle text-muted-foreground">
                                                    {supplier.address || '-'}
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
                                                                <Link href={route('suppliers.show', supplier.id)}>
                                                                    View
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem asChild>
                                                                <Link href={route('suppliers.edit', supplier.id)}>
                                                                    <Edit className="h-4 w-4 mr-2" />
                                                                    Edit
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem
                                                                onClick={() => {
                                                                    if (confirm('Are you sure?')) {
                                                                        router.delete(route('suppliers.destroy', supplier.id));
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

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { Plus, Package, Warehouse } from 'lucide-react';

interface PageProps {
    warehouses: any[];
}

export default function InventoryIndex({ warehouses }: PageProps) {
    return (
        <AppLayout>
            <Head title="Inventory" />
            
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Inventory</h1>
                        <p className="text-muted-foreground">Manage your warehouses and stock</p>
                    </div>
                    <div className="flex gap-2">
                        <Link href={route('inventory.warehouses')}>
                            <Button variant="outline">
                                <Warehouse className="h-4 w-4 mr-2" />
                                Manage Warehouses
                            </Button>
                        </Link>
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Stock Adjustment
                        </Button>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {warehouses.map((warehouse: any) => (
                        <Card key={warehouse.id}>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Package className="h-5 w-5" />
                                    {warehouse.name}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Location:</span>
                                        <span>{warehouse.location || 'N/A'}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Total Items:</span>
                                        <span>{warehouse.inventory_locations_count || 0}</span>
                                    </div>
                                    <Link href={route('inventory.warehouses')} className="text-sm text-primary hover:underline">
                                        View Details →
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                    
                    {warehouses.length === 0 && (
                        <Card className="col-span-full">
                            <CardContent className="flex flex-col items-center justify-center h-48">
                                <Package className="h-12 w-12 text-muted-foreground mb-4" />
                                <p className="text-muted-foreground">No warehouses configured</p>
                                <Link href={route('inventory.warehouses')} className="mt-2">
                                    <Button variant="link">Create your first warehouse</Button>
                                </Link>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}

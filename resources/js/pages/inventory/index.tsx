import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Inventory', href: '/inventory' }];

interface InventoryItem {
    _id: string;
    item_name: string;
    quantity: number;
    category: string;
    status: string;
}

export default function InventoryIndex({ items }: { items: InventoryItem[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Inventory" />
            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Inventory</h1>
                    <Link href={route('inventory.create')}><Button>Add New Item</Button></Link>
                </div>
                <div className="border rounded-lg overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-neutral-100">
                            <tr>
                                <th className="p-3 border-b">Item Name</th>
                                <th className="p-3 border-b">Quantity</th>
                                <th className="p-3 border-b">Category</th>
                                <th className="p-3 border-b">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map(item => (
                                <tr key={item._id} className="hover:bg-neutral-50">
                                    <td className="p-3 border-b">{item.item_name}</td>
                                    <td className="p-3 border-b">{item.quantity}</td>
                                    <td className="p-3 border-b">{item.category}</td>
                                    <td className="p-3 border-b capitalize">{item.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}

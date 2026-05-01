import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Reports', href: '/reports/expiring-inventory' },
    { title: 'Expiring Inventory', href: '/reports/expiring-inventory' },
];

interface InventoryItem {
    _id: string;
    item_name: string;
    quantity: number;
    expiry_date: string;
    status: string;
}

export default function ExpiringInventory({ items }: { items: InventoryItem[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Expiring Inventory" />
            <div className="p-6 space-y-6">
                <h1 className="text-2xl font-bold text-red-600">Items Expiring Soon (Next 30 Days)</h1>
                <div className="border rounded-lg overflow-hidden border-red-200">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-red-50">
                            <tr>
                                <th className="p-3 border-b border-red-200 text-red-900">Item Name</th>
                                <th className="p-3 border-b border-red-200 text-red-900">Quantity</th>
                                <th className="p-3 border-b border-red-200 text-red-900">Expiry Date</th>
                                <th className="p-3 border-b border-red-200 text-red-900">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.length > 0 ? (
                                items.map(item => (
                                    <tr key={item._id} className="hover:bg-red-50/50 bg-white">
                                        <td className="p-3 border-b border-red-100">{item.item_name}</td>
                                        <td className="p-3 border-b border-red-100">{item.quantity}</td>
                                        <td className="p-3 border-b border-red-100 font-medium text-red-700">{item.expiry_date}</td>
                                        <td className="p-3 border-b border-red-100 capitalize">{item.status}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="p-3 text-center text-neutral-500">No items expiring soon.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}

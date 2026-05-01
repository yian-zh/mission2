import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

import HeadingSmall from '@/components/heading-small';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Inventory', href: '/inventory' },
    { title: 'Add Item', href: '/inventory/create' },
];

export default function CreateInventory() {
    const { data, setData, post, errors, processing } = useForm({
        item_name: '',
        quantity: '',
        category: '',
        supplier: '',
        expiry_date: '',
        status: 'in-stock',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('inventory.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Add Inventory Item" />
            <div className="max-w-2xl mx-auto p-6 space-y-6">
                <HeadingSmall title="Add Inventory Item" description="Register a new item in inventory" />
                <form onSubmit={submit} className="space-y-6">
                    <div className="grid gap-2">
                        <Label htmlFor="item_name">Item Name</Label>
                        <Input id="item_name" value={data.item_name} onChange={(e) => setData('item_name', e.target.value)} required />
                        <InputError message={errors.item_name} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="quantity">Quantity</Label>
                        <Input id="quantity" type="number" value={data.quantity} onChange={(e) => setData('quantity', e.target.value)} required />
                        <InputError message={errors.quantity} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="category">Category</Label>
                        <Input id="category" value={data.category} onChange={(e) => setData('category', e.target.value)} required />
                        <InputError message={errors.category} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="supplier">Supplier</Label>
                        <Input id="supplier" value={data.supplier} onChange={(e) => setData('supplier', e.target.value)} required />
                        <InputError message={errors.supplier} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="expiry_date">Expiry Date</Label>
                        <Input id="expiry_date" type="date" value={data.expiry_date} onChange={(e) => setData('expiry_date', e.target.value)} required />
                        <InputError message={errors.expiry_date} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="status">Status</Label>
                        <select 
                            id="status" 
                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            value={data.status} 
                            onChange={(e) => setData('status', e.target.value)} 
                            required
                        >
                            <option value="in-stock">In Stock</option>
                            <option value="low-stock">Low Stock</option>
                            <option value="out-of-stock">Out of Stock</option>
                        </select>
                        <InputError message={errors.status} />
                    </div>
                    <Button disabled={processing}>Add Item</Button>
                </form>
            </div>
        </AppLayout>
    );
}

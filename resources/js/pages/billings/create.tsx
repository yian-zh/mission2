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
    { title: 'Billings', href: '/billings' },
    { title: 'Create Bill', href: '/billings/create' },
];

interface Patient { _id: string; name: string; }

export default function CreateBilling({ patients }: { patients: Patient[] }) {
    const { data, setData, post, errors, processing } = useForm({
        patient_id: '',
        amount: '',
        status: 'unpaid',
        billing_date: new Date().toISOString().split('T')[0],
        due_date: '',
        description: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('billings.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Bill" />
            <div className="max-w-2xl mx-auto p-6 space-y-6">
                <HeadingSmall title="Create Bill" description="Issue a new bill for a patient" />
                <form onSubmit={submit} className="space-y-6">
                    <div className="grid gap-2">
                        <Label htmlFor="patient_id">Patient</Label>
                        <select 
                            id="patient_id" 
                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            value={data.patient_id} 
                            onChange={(e) => setData('patient_id', e.target.value)} 
                            required
                        >
                            <option value="">Select Patient</option>
                            {patients.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                        </select>
                        <InputError message={errors.patient_id} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="amount">Amount</Label>
                        <Input id="amount" type="number" step="0.01" value={data.amount} onChange={(e) => setData('amount', e.target.value)} required />
                        <InputError message={errors.amount} />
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
                            <option value="paid">Paid</option>
                            <option value="unpaid">Unpaid</option>
                            <option value="pending">Pending</option>
                        </select>
                        <InputError message={errors.status} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="billing_date">Billing Date</Label>
                        <Input id="billing_date" type="date" value={data.billing_date} onChange={(e) => setData('billing_date', e.target.value)} required />
                        <InputError message={errors.billing_date} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="due_date">Due Date</Label>
                        <Input id="due_date" type="date" value={data.due_date} onChange={(e) => setData('due_date', e.target.value)} required />
                        <InputError message={errors.due_date} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="description">Description</Label>
                        <textarea 
                            id="description" 
                            className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            value={data.description} 
                            onChange={(e) => setData('description', e.target.value)} 
                        />
                        <InputError message={errors.description} />
                    </div>
                    <Button disabled={processing}>Create Bill</Button>
                </form>
            </div>
        </AppLayout>
    );
}

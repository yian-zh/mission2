import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Billings', href: '/billings' }];

interface Billing {
    _id: string;
    patient: { name: string };
    amount: number;
    status: string;
    due_date: string;
}

export default function BillingIndex({ billings }: { billings: Billing[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Billings" />
            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Billings</h1>
                    <Link href={route('billings.create')}><Button>Create New Bill</Button></Link>
                </div>
                <div className="border rounded-lg overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-neutral-100">
                            <tr>
                                <th className="p-3 border-b">Patient</th>
                                <th className="p-3 border-b">Amount</th>
                                <th className="p-3 border-b">Status</th>
                                <th className="p-3 border-b">Due Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {billings.map(bill => (
                                <tr key={bill._id} className="hover:bg-neutral-50">
                                    <td className="p-3 border-b">{bill.patient?.name}</td>
                                    <td className="p-3 border-b">${bill.amount}</td>
                                    <td className="p-3 border-b capitalize">{bill.status}</td>
                                    <td className="p-3 border-b">{bill.due_date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}

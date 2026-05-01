import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Reports', href: '/reports/unpaid-billings' },
    { title: 'Unpaid Billings', href: '/reports/unpaid-billings' },
];

interface Billing {
    _id: string;
    patient: { name: string };
    amount: number;
    due_date: string;
}

export default function UnpaidBillings({ billings }: { billings: Billing[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Unpaid Billings" />
            <div className="p-6 space-y-6">
                <h1 className="text-2xl font-bold text-orange-600">Unpaid Billing Records</h1>
                <div className="border rounded-lg overflow-hidden border-orange-200">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-orange-50">
                            <tr>
                                <th className="p-3 border-b border-orange-200 text-orange-900">Patient</th>
                                <th className="p-3 border-b border-orange-200 text-orange-900">Amount</th>
                                <th className="p-3 border-b border-orange-200 text-orange-900">Due Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {billings.length > 0 ? (
                                billings.map(bill => (
                                    <tr key={bill._id} className="hover:bg-orange-50/50 bg-white">
                                        <td className="p-3 border-b border-orange-100">{bill.patient?.name}</td>
                                        <td className="p-3 border-b border-orange-100 font-bold text-orange-700">${bill.amount}</td>
                                        <td className="p-3 border-b border-orange-100">{bill.due_date}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} className="p-3 text-center text-neutral-500">No unpaid billings found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}

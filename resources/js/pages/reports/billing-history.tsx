import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Reports', href: '/reports/billing-history' },
    { title: 'Billing History', href: '/reports/billing-history' },
];

interface Billing {
    _id: string;
    patient: { name: string };
    amount: number;
    status: string;
    billing_date: string;
    due_date: string;
}

interface Patient { _id: string; name: string; }

export default function BillingHistory({ billings, patients }: { billings: Billing[], patients: Patient[] }) {
    const handlePatientChange = (patientId: string) => {
        router.get(route('reports.billing-history'), { patient_id: patientId }, { preserveState: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Billing History" />
            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Billing History</h1>
                    <select 
                        className="flex h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        onChange={(e) => handlePatientChange(e.target.value)}
                    >
                        <option value="">All Patients</option>
                        {patients.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
                    </select>
                </div>
                <div className="border rounded-lg overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-neutral-100">
                            <tr>
                                <th className="p-3 border-b">Patient</th>
                                <th className="p-3 border-b">Amount</th>
                                <th className="p-3 border-b">Date</th>
                                <th className="p-3 border-b">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {billings.map(bill => (
                                <tr key={bill._id} className="hover:bg-neutral-50">
                                    <td className="p-3 border-b">{bill.patient?.name}</td>
                                    <td className="p-3 border-b">${bill.amount}</td>
                                    <td className="p-3 border-b">{bill.billing_date}</td>
                                    <td className="p-3 border-b capitalize">{bill.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}

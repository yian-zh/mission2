import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Patients',
        href: '/patients',
    },
];

interface Patient {
    _id: string;
    name: string;
    email: string;
    phone: string;
    gender: string;
}

export default function PatientIndex({ patients }: { patients: Patient[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Patients" />

            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Patients</h1>
                    <Link href={route('patients.create')}>
                        <Button>Register New Patient</Button>
                    </Link>
                </div>

                <div className="border rounded-lg overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-neutral-100">
                            <tr>
                                <th className="p-3 border-b">Name</th>
                                <th className="p-3 border-b">Email</th>
                                <th className="p-3 border-b">Phone</th>
                                <th className="p-3 border-b">Gender</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.length > 0 ? (
                                patients.map((patient) => (
                                    <tr key={patient._id} className="hover:bg-neutral-50">
                                        <td className="p-3 border-b">{patient.name}</td>
                                        <td className="p-3 border-b">{patient.email}</td>
                                        <td className="p-3 border-b">{patient.phone}</td>
                                        <td className="p-3 border-b">{patient.gender}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="p-3 text-center text-neutral-500">No patients found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}

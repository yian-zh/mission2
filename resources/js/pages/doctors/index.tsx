import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Doctors', href: '/doctors' }];

interface Doctor { _id: string; name: string; email: string; specialization: string; }

export default function DoctorIndex({ doctors }: { doctors: Doctor[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Doctors" />
            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Doctors</h1>
                    <Link href={route('doctors.create')}><Button>Register New Doctor</Button></Link>
                </div>
                <div className="border rounded-lg overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-neutral-100">
                            <tr>
                                <th className="p-3 border-b">Name</th>
                                <th className="p-3 border-b">Email</th>
                                <th className="p-3 border-b">Specialization</th>
                            </tr>
                        </thead>
                        <tbody>
                            {doctors.map(doctor => (
                                <tr key={doctor._id} className="hover:bg-neutral-50">
                                    <td className="p-3 border-b">{doctor.name}</td>
                                    <td className="p-3 border-b">{doctor.email}</td>
                                    <td className="p-3 border-b">{doctor.specialization}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}

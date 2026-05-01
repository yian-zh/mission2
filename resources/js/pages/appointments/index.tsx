import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Appointments', href: '/appointments' }];

interface Appointment {
    _id: string;
    patient: { name: string };
    doctor: { name: string };
    appointment_date: string;
    status: string;
}

export default function AppointmentIndex({ appointments }: { appointments: Appointment[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Appointments" />
            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Appointments</h1>
                    <Link href={route('appointments.create')}><Button>Schedule Appointment</Button></Link>
                </div>
                <div className="border rounded-lg overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-neutral-100">
                            <tr>
                                <th className="p-3 border-b">Patient</th>
                                <th className="p-3 border-b">Doctor</th>
                                <th className="p-3 border-b">Date</th>
                                <th className="p-3 border-b">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.map(appt => (
                                <tr key={appt._id} className="hover:bg-neutral-50">
                                    <td className="p-3 border-b">{appt.patient?.name}</td>
                                    <td className="p-3 border-b">{appt.doctor?.name}</td>
                                    <td className="p-3 border-b">{new Date(appt.appointment_date).toLocaleString()}</td>
                                    <td className="p-3 border-b capitalize">{appt.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}

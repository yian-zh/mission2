import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Reports', href: '/reports/appointments-by-doctor' },
    { title: 'Appointments by Doctor', href: '/reports/appointments-by-doctor' },
];

interface Appointment {
    _id: string;
    patient: { name: string };
    doctor: { name: string };
    appointment_date: string;
    status: string;
}

interface Doctor { _id: string; name: string; }

export default function AppointmentsByDoctor({ appointments, doctors }: { appointments: Appointment[], doctors: Doctor[] }) {
    const handleDoctorChange = (doctorId: string) => {
        router.get(route('reports.appointments-by-doctor'), { doctor_id: doctorId }, { preserveState: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Appointments by Doctor" />
            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Appointments by Doctor</h1>
                    <select 
                        className="flex h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        onChange={(e) => handleDoctorChange(e.target.value)}
                    >
                        <option value="">All Doctors</option>
                        {doctors.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
                    </select>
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

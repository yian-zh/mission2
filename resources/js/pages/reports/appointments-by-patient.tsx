import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Reports', href: '/reports/appointments-by-patient' },
    { title: 'Appointments by Patient', href: '/reports/appointments-by-patient' },
];

interface Appointment {
    _id: string;
    patient: { name: string };
    doctor: { name: string };
    appointment_date: string;
    status: string;
}

interface Patient { _id: string; name: string; }

export default function AppointmentsByPatient({ appointments, patients }: { appointments: Appointment[], patients: Patient[] }) {
    const handlePatientChange = (patientId: string) => {
        router.get(route('reports.appointments-by-patient'), { patient_id: patientId }, { preserveState: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Appointments by Patient" />
            <div className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Appointments by Patient</h1>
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

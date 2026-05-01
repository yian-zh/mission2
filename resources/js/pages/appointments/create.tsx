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
    { title: 'Appointments', href: '/appointments' },
    { title: 'Schedule Appointment', href: '/appointments/create' },
];

interface Patient { _id: string; name: string; }
interface Doctor { _id: string; name: string; }

export default function CreateAppointment({ patients, doctors }: { patients: Patient[], doctors: Doctor[] }) {
    const { data, setData, post, errors, processing } = useForm({
        patient_id: '',
        doctor_id: '',
        appointment_date: '',
        status: 'scheduled',
        notes: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('appointments.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Schedule Appointment" />
            <div className="max-w-2xl mx-auto p-6 space-y-6">
                <HeadingSmall title="Schedule Appointment" description="Create a new appointment" />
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
                        <Label htmlFor="doctor_id">Doctor</Label>
                        <select 
                            id="doctor_id" 
                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            value={data.doctor_id} 
                            onChange={(e) => setData('doctor_id', e.target.value)} 
                            required
                        >
                            <option value="">Select Doctor</option>
                            {doctors.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
                        </select>
                        <InputError message={errors.doctor_id} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="appointment_date">Date & Time</Label>
                        <Input id="appointment_date" type="datetime-local" value={data.appointment_date} onChange={(e) => setData('appointment_date', e.target.value)} required />
                        <InputError message={errors.appointment_date} />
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
                            <option value="scheduled">Scheduled</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                        <InputError message={errors.status} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="notes">Notes</Label>
                        <textarea 
                            id="notes" 
                            className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            value={data.notes} 
                            onChange={(e) => setData('notes', e.target.value)} 
                        />
                        <InputError message={errors.notes} />
                    </div>
                    <Button disabled={processing}>Schedule Appointment</Button>
                </form>
            </div>
        </AppLayout>
    );
}

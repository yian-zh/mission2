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
    { title: 'Doctors', href: '/doctors' },
    { title: 'Register Doctor', href: '/doctors/create' },
];

export default function CreateDoctor() {
    const { data, setData, post, errors, processing } = useForm({
        name: '',
        email: '',
        phone: '',
        specialization: '',
        license_number: '',
        availability: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('doctors.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Register Doctor" />
            <div className="max-w-2xl mx-auto p-6 space-y-6">
                <HeadingSmall title="Doctor Registration" description="Register a new doctor" />
                <form onSubmit={submit} className="space-y-6">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} required />
                        <InputError message={errors.name} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} required />
                        <InputError message={errors.email} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" value={data.phone} onChange={(e) => setData('phone', e.target.value)} required />
                        <InputError message={errors.phone} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="specialization">Specialization</Label>
                        <Input id="specialization" value={data.specialization} onChange={(e) => setData('specialization', e.target.value)} required />
                        <InputError message={errors.specialization} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="license_number">License Number</Label>
                        <Input id="license_number" value={data.license_number} onChange={(e) => setData('license_number', e.target.value)} required />
                        <InputError message={errors.license_number} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="availability">Availability</Label>
                        <textarea 
                            id="availability" 
                            className="flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            value={data.availability} 
                            onChange={(e) => setData('availability', e.target.value)} 
                        />
                        <InputError message={errors.availability} />
                    </div>
                    <Button disabled={processing}>Register Doctor</Button>
                </form>
            </div>
        </AppLayout>
    );
}

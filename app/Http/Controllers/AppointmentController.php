<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\Patient;
use App\Models\Doctor;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AppointmentController extends Controller
{
    public function index()
    {
        return Inertia::render('appointments/index', [
            'appointments' => Appointment::with(['patient', 'doctor'])->get()
        ]);
    }

    public function create()
    {
        return Inertia::render('appointments/create', [
            'patients' => Patient::all(['_id', 'name']),
            'doctors' => Doctor::all(['_id', 'name'])
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'patient_id' => 'required|string',
            'doctor_id' => 'required|string',
            'appointment_date' => 'required|date',
            'status' => 'required|string',
            'notes' => 'nullable|string',
        ]);

        Appointment::create($validated);

        return redirect()->route('appointments.index');
    }
}

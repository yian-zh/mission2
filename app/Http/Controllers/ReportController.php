<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\Billing;
use App\Models\Inventory;
use App\Models\Patient;
use App\Models\Doctor;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class ReportController extends Controller
{
    public function appointmentsByPatient(Request $request)
    {
        $patientId = $request->query('patient_id');
        $query = Appointment::with(['patient', 'doctor']);
        
        if ($patientId) {
            $query->where('patient_id', $patientId);
        }

        return Inertia::render('reports/appointments-by-patient', [
            'appointments' => $query->get(),
            'patients' => Patient::all(['_id', 'name'])
        ]);
    }

    public function appointmentsByDoctor(Request $request)
    {
        $doctorId = $request->query('doctor_id');
        $query = Appointment::with(['patient', 'doctor']);
        
        if ($doctorId) {
            $query->where('doctor_id', $doctorId);
        }

        return Inertia::render('reports/appointments-by-doctor', [
            'appointments' => $query->get(),
            'doctors' => Doctor::all(['_id', 'name'])
        ]);
    }

    public function billingHistoryByPatient(Request $request)
    {
        $patientId = $request->query('patient_id');
        $query = Billing::with('patient');
        
        if ($patientId) {
            $query->where('patient_id', $patientId);
        }

        return Inertia::render('reports/billing-history', [
            'billings' => $query->get(),
            'patients' => Patient::all(['_id', 'name'])
        ]);
    }

    public function expiringInventory()
    {
        $nearExpiryDate = Carbon::now()->addDays(30);
        $items = Inventory::where('expiry_date', '<=', $nearExpiryDate->toDateString())
                          ->where('expiry_date', '>=', Carbon::now()->toDateString())
                          ->get();

        return Inertia::render('reports/expiring-inventory', [
            'items' => $items
        ]);
    }

    public function unpaidBillings()
    {
        $billings = Billing::with('patient')
                           ->where('status', 'unpaid')
                           ->get();

        return Inertia::render('reports/unpaid-billings', [
            'billings' => $billings
        ]);
    }
}

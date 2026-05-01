<?php

namespace App\Http\Controllers;

use App\Models\Billing;
use App\Models\Patient;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BillingController extends Controller
{
    public function index()
    {
        return Inertia::render('billings/index', [
            'billings' => Billing::with('patient')->get()
        ]);
    }

    public function create()
    {
        return Inertia::render('billings/create', [
            'patients' => Patient::all(['_id', 'name'])
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'patient_id' => 'required|string',
            'amount' => 'required|numeric',
            'status' => 'required|string',
            'billing_date' => 'required|date',
            'due_date' => 'required|date',
            'description' => 'nullable|string',
        ]);

        Billing::create($validated);

        return redirect()->route('billings.index');
    }
}

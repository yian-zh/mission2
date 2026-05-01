<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DoctorController extends Controller
{
    public function index()
    {
        return Inertia::render('doctors/index', [
            'doctors' => Doctor::all()
        ]);
    }

    public function create()
    {
        return Inertia::render('doctors/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:doctors,email',
            'phone' => 'required|string|max:20',
            'specialization' => 'required|string',
            'license_number' => 'required|string',
            'availability' => 'nullable|string',
        ]);

        Doctor::create($validated);

        return redirect()->route('doctors.index');
    }
}

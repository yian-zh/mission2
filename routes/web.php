<?php

use App\Http\Controllers\PatientController;
use App\Http\Controllers\DoctorController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\BillingController;
use App\Http\Controllers\InventoryController;
use App\Http\Controllers\ReportController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // Healthcare System Routes
    Route::resource('patients', PatientController::class);
    Route::resource('doctors', DoctorController::class);
    Route::resource('appointments', AppointmentController::class);
    Route::resource('billings', BillingController::class);
    Route::resource('inventory', InventoryController::class);

    // Reports
    Route::prefix('reports')->name('reports.')->group(function () {
        Route::get('appointments-by-patient', [ReportController::class, 'appointmentsByPatient'])->name('appointments-by-patient');
        Route::get('appointments-by-doctor', [ReportController::class, 'appointmentsByDoctor'])->name('appointments-by-doctor');
        Route::get('billing-history', [ReportController::class, 'billingHistoryByPatient'])->name('billing-history');
        Route::get('expiring-inventory', [ReportController::class, 'expiringInventory'])->name('expiring-inventory');
        Route::get('unpaid-billings', [ReportController::class, 'unpaidBillings'])->name('unpaid-billings');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';

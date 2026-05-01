<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Billing extends Model
{
    use HasFactory;

    protected $connection = 'mongodb';
    protected $collection = 'billings';

    protected $fillable = [
        'patient_id',
        'amount',
        'status', // paid, unpaid, pending
        'billing_date',
        'due_date',
        'description',
    ];

    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }
}

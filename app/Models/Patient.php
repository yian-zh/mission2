<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Patient extends Model
{
    use HasFactory;

    protected $connection = 'mongodb';
    protected $collection = 'patients';

    protected $fillable = [
        'name',
        'email',
        'phone',
        'date_of_birth',
        'address',
        'gender',
        'medical_history',
    ];
}

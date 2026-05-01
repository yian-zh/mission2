<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Doctor extends Model
{
    use HasFactory;

    protected $connection = 'mongodb';
    protected $collection = 'doctors';

    protected $fillable = [
        'name',
        'email',
        'phone',
        'specialization',
        'license_number',
        'availability',
    ];
}

<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Inventory extends Model
{
    use HasFactory;

    protected $connection = 'mongodb';
    protected $collection = 'inventory';

    protected $fillable = [
        'item_name',
        'quantity',
        'category',
        'supplier',
        'expiry_date',
        'status', // in-stock, low-stock, out-of-stock
    ];
}

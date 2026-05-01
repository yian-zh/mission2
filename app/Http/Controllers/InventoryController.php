<?php

namespace App\Http\Controllers;

use App\Models\Inventory;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InventoryController extends Controller
{
    public function index()
    {
        return Inertia::render('inventory/index', [
            'items' => Inventory::all()
        ]);
    }

    public function create()
    {
        return Inertia::render('inventory/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'item_name' => 'required|string',
            'quantity' => 'required|integer',
            'category' => 'required|string',
            'supplier' => 'required|string',
            'expiry_date' => 'required|date',
            'status' => 'required|string',
        ]);

        Inventory::create($validated);

        return redirect()->route('inventory.index');
    }
}

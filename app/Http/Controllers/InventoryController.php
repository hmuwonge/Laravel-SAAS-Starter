<?php

namespace App\Http\Controllers;

use App\Models\InventoryLocation;
use App\Models\Warehouse;
use App\Models\Item;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class InventoryController extends Controller
{
    public function index(Request $request): Response
    {
        $workspace = $request->attributes->get('workspace');
        $warehouses = Warehouse::where('workspace_id', $workspace->id)
            ->where('is_active', true)
            ->withCount('inventoryLocations')
            ->get();
            
        return Inertia::render('inventory/index', [
            'warehouses' => $warehouses,
        ]);
    }

    public function warehouses(Request $request): Response
    {
        $workspace = $request->attributes->get('workspace');
        $warehouses = Warehouse::where('workspace_id', $workspace->id)
            ->where('is_active', true)
            ->get();
            
        return Inertia::render('inventory/warehouses', [
            'warehouses' => $warehouses,
        ]);
    }

    public function storeWarehouse(Request $request): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'location' => 'nullable|string',
        ]);
        
        Warehouse::create([
            'workspace_id' => $workspace->id,
            ...$validated,
        ]);
        
        return redirect()->route('inventory.warehouses')
            ->with('success', 'Warehouse created successfully');
    }
}

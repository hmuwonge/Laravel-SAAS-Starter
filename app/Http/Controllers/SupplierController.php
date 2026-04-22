<?php

namespace App\Http\Controllers;

use App\Models\Supplier;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SupplierController extends Controller
{
    public function index(Request $request): Response
    {
        $workspace = $request->attributes->get('workspace');
        $suppliers = Supplier::where('workspace_id', $workspace->id)
            ->where('is_active', true)
            ->orderBy('created_at', 'desc')
            ->paginate(20);
            
        return Inertia::render('suppliers/index', [
            'suppliers' => $suppliers,
        ]);
    }
    
    public function create(Request $request): Response
    {
        return Inertia::render('suppliers/create');
    }
    
    public function store(Request $request): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
        ]);
        
        Supplier::create([
            'workspace_id' => $workspace->id,
            ...$validated,
        ]);
        
        return redirect()->route('suppliers.index')
            ->with('success', 'Supplier created successfully');
    }
    
    public function show(Request $request, Supplier $supplier): Response
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($supplier->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $supplier->load('purchases');
        
        return Inertia::render('suppliers/show', [
            'supplier' => $supplier,
        ]);
    }
    
    public function edit(Request $request, Supplier $supplier): Response
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($supplier->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        return Inertia::render('suppliers/edit', [
            'supplier' => $supplier,
        ]);
    }
    
    public function update(Request $request, Supplier $supplier): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($supplier->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'is_active' => 'boolean',
        ]);
        
        $supplier->update($validated);
        
        return redirect()->route('suppliers.index')
            ->with('success', 'Supplier updated successfully');
    }
    
    public function destroy(Request $request, Supplier $supplier): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($supplier->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $supplier->delete();
        
        return redirect()->route('suppliers.index')
            ->with('success', 'Supplier deleted successfully');
    }
}

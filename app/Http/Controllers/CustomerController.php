<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CustomerController extends Controller
{
    public function index(Request $request): Response
    {
        $workspace = $request->attributes->get('workspace');
        $customers = Customer::where('workspace_id', $workspace->id)
            ->where('is_active', true)
            ->orderBy('created_at', 'desc')
            ->paginate(20);
            
        return Inertia::render('customers/index', [
            'customers' => $customers,
        ]);
    }
    
    public function create(Request $request): Response
    {
        return Inertia::render('customers/create');
    }
    
    public function store(Request $request): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'tax_number' => 'nullable|string|max:50',
        ]);
        
        Customer::create([
            'workspace_id' => $workspace->id,
            ...$validated,
        ]);
        
        return redirect()->route('customers.index')
            ->with('success', 'Customer created successfully');
    }
    
    public function show(Request $request, Customer $customer): Response
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($customer->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        return Inertia::render('customers/show', [
            'customer' => $customer,
        ]);
    }
    
    public function edit(Request $request, Customer $customer): Response
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($customer->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        return Inertia::render('customers/edit', [
            'customer' => $customer,
        ]);
    }
    
    public function update(Request $request, Customer $customer): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($customer->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'tax_number' => 'nullable|string|max:50',
            'is_active' => 'boolean',
        ]);
        
        $customer->update($validated);
        
        return redirect()->route('customers.index')
            ->with('success', 'Customer updated successfully');
    }
    
    public function destroy(Request $request, Customer $customer): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($customer->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $customer->delete();
        
        return redirect()->route('customers.index')
            ->with('success', 'Customer deleted successfully');
    }
}

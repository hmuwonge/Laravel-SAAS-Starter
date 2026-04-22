<?php

namespace App\Http\Controllers;

use App\Models\Sale;
use App\Models\Customer;
use App\Services\SalesService;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SaleController extends Controller
{
    protected SalesService $salesService;

    public function __construct(SalesService $salesService)
    {
        $this->salesService = $salesService;
    }

    public function index(Request $request): Response
    {
        $workspace = $request->attributes->get('workspace');
        $sales = Sale::where('workspace_id', $workspace->id)
            ->with('customer', 'user')
            ->orderBy('created_at', 'desc')
            ->paginate(20);
            
        $customers = Customer::where('workspace_id', $workspace->id)->get();
            
        return Inertia::render('sales/index', [
            'sales' => $sales,
            'customers' => $customers,
        ]);
    }
    
    public function create(Request $request): Response
    {
        $workspace = $request->attributes->get('workspace');
        $customers = Customer::where('workspace_id', $workspace->id)
            ->where('is_active', true)
            ->get();
        
        return Inertia::render('sales/create', [
            'customers' => $customers,
        ]);
    }
    
    public function store(Request $request): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        $validated = $request->validate([
            'customer_id' => 'nullable|exists:customers,id',
            'items' => 'required|array|min:1',
            'items.*.item_id' => 'required|exists:items,id',
            'items.*.quantity' => 'required|numeric|min:0.01',
            'items.*.unit_price' => 'required|numeric|min:0',
            'payment_method' => 'required|string',
            'amount_paid' => 'required|numeric|min:0',
            'notes' => 'nullable|string',
        ]);
        
        $sale = $this->salesService->processSale([
            'workspace_id' => $workspace->id,
            'user_id' => $request->user()->id,
            'warehouse_id' => $request->input('warehouse_id', null),
            ...$validated,
        ]);
        
        return redirect()->route('sales.show', $sale)
            ->with('success', 'Sale created successfully');
    }
    
    public function show(Request $request, Sale $sale): Response
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($sale->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $sale->load('customer', 'user', 'saleItems.item');
        
        return Inertia::render('sales/show', [
            'sale' => $sale,
        ]);
    }
    
    public function destroy(Request $request, Sale $sale): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($sale->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $sale->delete();
        
        return redirect()->route('sales.index')
            ->with('success', 'Sale deleted successfully');
    }
}

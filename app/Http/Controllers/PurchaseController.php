<?php

namespace App\Http\Controllers;

use App\Models\Purchase;
use App\Models\Supplier;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class PurchaseController extends Controller
{
    public function index(Request $request): Response
    {
        $workspace = $request->attributes->get('workspace');
        $purchases = Purchase::where('workspace_id', $workspace->id)
            ->with('supplier', 'user')
            ->orderBy('created_at', 'desc')
            ->paginate(20);
            
        $suppliers = Supplier::where('workspace_id', $workspace->id)
            ->where('is_active', true)
            ->get();
            
        return Inertia::render('purchases/index', [
            'purchases' => $purchases,
            'suppliers' => $suppliers,
        ]);
    }
    
    public function create(Request $request): Response
    {
        $workspace = $request->attributes->get('workspace');
        $suppliers = Supplier::where('workspace_id', $workspace->id)
            ->where('is_active', true)
            ->get();
        
        return Inertia::render('purchases/create', [
            'suppliers' => $suppliers,
        ]);
    }
    
    public function store(Request $request): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        $validated = $request->validate([
            'supplier_id' => 'required|exists:suppliers,id',
            'items' => 'required|array|min:1',
            'items.*.item_id' => 'required|exists:items,id',
            'items.*.quantity' => 'required|numeric|min:0.01',
            'items.*.unit_cost' => 'required|numeric|min:0',
            'notes' => 'nullable|string',
        ]);
        
        $purchase = Purchase::create([
            'workspace_id' => $workspace->id,
            'user_id' => $request->user()->id,
            'supplier_id' => $validated['supplier_id'],
            'purchase_order_number' => $this->generatePONumber($workspace->id),
            'subtotal' => 0,
            'tax' => 0,
            'total' => 0,
            'status' => 'pending',
        ]);
        
        return redirect()->route('purchases.show', $purchase)
            ->with('success', 'Purchase order created successfully');
    }
    
    public function show(Request $request, Purchase $purchase): Response
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($purchase->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $purchase->load('supplier', 'user', 'purchaseItems.item');
        
        return Inertia::render('purchases/show', [
            'purchase' => $purchase,
        ]);
    }
    
    public function destroy(Request $request, Purchase $purchase): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($purchase->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $purchase->delete();
        
        return redirect()->route('purchases.index')
            ->with('success', 'Purchase order deleted successfully');
    }
    
    private function generatePONumber(string $workspaceId): string
    {
        $count = Purchase::where('workspace_id', $workspaceId)->count() + 1;
        return 'PO-' . str_pad((string) $count, 6, '0', STR_PAD_LEFT);
    }
}

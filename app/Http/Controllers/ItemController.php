<?php

namespace App\Http\Controllers;

use App\Models\Item;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ItemController extends Controller
{
    public function index(Request $request): Response
    {
        $workspace = $request->attributes->get('workspace');
        $items = Item::where('workspace_id', $workspace->id)
            ->where('is_active', true)
            ->with('category')
            ->orderBy('created_at', 'desc')
            ->paginate(20);
            
        $categories = Category::where('workspace_id', $workspace->id)->get();
            
        return Inertia::render('items/index', [
            'items' => $items,
            'categories' => $categories,
        ]);
    }
    
    public function create(Request $request): Response
    {
        $workspace = $request->attributes->get('workspace');
        $categories = Category::where('workspace_id', $workspace->id)->get();
        
        return Inertia::render('items/create', [
            'categories' => $categories,
        ]);
    }
    
    public function store(Request $request): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'sku' => 'required|string|max:100',
            'category_id' => 'nullable|exists:categories,id',
            'description' => 'nullable|string',
            'cost' => 'required|numeric|min:0',
            'price' => 'required|numeric|min:0',
            'stock_quantity' => 'required|integer|min:0',
        ]);
        
        Item::create([
            'workspace_id' => $workspace->id,
            ...$validated,
        ]);
        
        return redirect()->route('items.index')
            ->with('success', 'Item created successfully');
    }
    
    public function show(Request $request, Item $item): Response
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($item->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $item->load('category', 'inventoryLocations.warehouse');
        
        return Inertia::render('items/show', [
            'item' => $item,
        ]);
    }
    
    public function edit(Request $request, Item $item): Response
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($item->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $categories = Category::where('workspace_id', $workspace->id)->get();
        
        return Inertia::render('items/edit', [
            'item' => $item,
            'categories' => $categories,
        ]);
    }
    
    public function update(Request $request, Item $item): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($item->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'sku' => 'required|string|max:100',
            'category_id' => 'nullable|exists:categories,id',
            'description' => 'nullable|string',
            'cost' => 'required|numeric|min:0',
            'price' => 'required|numeric|min:0',
            'stock_quantity' => 'required|integer|min:0',
            'is_active' => 'boolean',
        ]);
        
        $item->update($validated);
        
        return redirect()->route('items.index')
            ->with('success', 'Item updated successfully');
    }
    
    public function destroy(Request $request, Item $item): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($item->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $item->delete();
        
        return redirect()->route('items.index')
            ->with('success', 'Item deleted successfully');
    }
}

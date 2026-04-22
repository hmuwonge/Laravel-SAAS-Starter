<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(Request $request): Response
    {
        $workspace = $request->attributes->get('workspace');
        $categories = Category::where('workspace_id', $workspace->id)
            ->where('is_active', true)
            ->orderBy('name')
            ->get();
            
        return Inertia::render('categories/index', [
            'categories' => $categories,
        ]);
    }
    
    public function create(Request $request): Response
    {
        return Inertia::render('categories/create');
    }
    
    public function store(Request $request): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);
        
        Category::create([
            'workspace_id' => $workspace->id,
            ...$validated,
        ]);
        
        return redirect()->route('categories.index')
            ->with('success', 'Category created successfully');
    }
    
    public function edit(Request $request, Category $category): Response
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($category->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        return Inertia::render('categories/edit', [
            'category' => $category,
        ]);
    }
    
    public function update(Request $request, Category $category): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($category->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'is_active' => 'boolean',
        ]);
        
        $category->update($validated);
        
        return redirect()->route('categories.index')
            ->with('success', 'Category updated successfully');
    }
    
    public function destroy(Request $request, Category $category): RedirectResponse
    {
        $workspace = $request->attributes->get('workspace');
        
        if ($category->workspace_id !== $workspace->id) {
            abort(403);
        }
        
        $category->delete();
        
        return redirect()->route('categories.index')
            ->with('success', 'Category deleted successfully');
    }
}

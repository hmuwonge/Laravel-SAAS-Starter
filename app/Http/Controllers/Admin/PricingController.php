<?php

namespace App\Http\Controllers\Admin;

use App\Models\PricingTier;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Routing\Controller;

class PricingController extends Controller
{
    public function index()
    {
        $pricingTiers = PricingTier::orderBy('price')->get();

        return Inertia::render('retailsmart/SysControl/Pricing', [
            'pricingTiers' => $pricingTiers,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'price' => 'required|numeric|min:0',
            'interval' => 'required|in:monthly,yearly',
            'features' => 'required|array',
            'is_active' => 'boolean',
        ]);

        PricingTier::create($validated);

        return redirect()->back()->with('success', 'Pricing tier created successfully.');
    }

    public function update(Request $request, PricingTier $tier)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'price' => 'required|numeric|min:0',
            'interval' => 'required|in:monthly,yearly',
            'features' => 'required|array',
            'is_active' => 'boolean',
        ]);

        $tier->update($validated);

        return redirect()->back()->with('success', 'Pricing tier updated successfully.');
    }

    public function destroy(PricingTier $tier)
    {
        $tier->delete();

        return redirect()->back()->with('success', 'Pricing tier deleted successfully.');
    }
}

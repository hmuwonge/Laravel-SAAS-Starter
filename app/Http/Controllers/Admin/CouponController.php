<?php

namespace App\Http\Controllers\Admin;

use App\Models\CouponCode;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Routing\Controller;

class CouponController extends Controller
{
    public function index()
    {
        $coupons = CouponCode::orderBy('created_at', 'desc')->paginate(20);

        return Inertia::render('retailsmart/SysControl/Coupons', [
            'coupons' => $coupons,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => 'required|string|unique:coupon_codes,code',
            'description' => 'nullable|string',
            'discount_type' => 'required|in:percentage,fixed',
            'discount_value' => 'required|numeric|min:0',
            'max_uses' => 'nullable|integer|min:0',
            'max_uses_per_account' => 'nullable|integer|min:0',
            'valid_from' => 'nullable|date',
            'valid_until' => 'nullable|date|after:valid_from',
            'is_active' => 'boolean',
        ]);

        CouponCode::create($validated);

        return redirect()->back()->with('success', 'Coupon created successfully.');
    }

    public function update(Request $request, CouponCode $coupon)
    {
        $validated = $request->validate([
            'description' => 'nullable|string',
            'discount_type' => 'required|in:percentage,fixed',
            'discount_value' => 'required|numeric|min:0',
            'max_uses' => 'nullable|integer|min:0',
            'max_uses_per_account' => 'nullable|integer|min:0',
            'valid_from' => 'nullable|date',
            'valid_until' => 'nullable|date|after:valid_from',
            'is_active' => 'boolean',
        ]);

        $coupon->update($validated);

        return redirect()->back()->with('success', 'Coupon updated successfully.');
    }

    public function destroy(CouponCode $coupon)
    {
        $coupon->delete();

        return redirect()->back()->with('success', 'Coupon deleted successfully.');
    }
}

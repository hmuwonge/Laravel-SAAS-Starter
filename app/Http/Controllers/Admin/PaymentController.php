<?php

namespace App\Http\Controllers\Admin;

use App\Models\Payment;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Routing\Controller;

class PaymentController extends Controller
{
    public function index()
    {
        $payments = Payment::with(['workspace', 'account'])
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return Inertia::render('retailsmart/SysControl/Payments', [
            'payments' => $payments,
        ]);
    }

    public function show(Payment $payment)
    {
        $payment->load(['workspace', 'account']);

        return Inertia::render('retailsmart/SysControl/Payments', [
            'payment' => $payment,
        ]);
    }

    public function approve(Payment $payment)
    {
        $payment->update(['status' => 'approved']);

        return redirect()->back()->with('success', 'Payment approved successfully.');
    }

    public function reject(Payment $payment)
    {
        $payment->update(['status' => 'rejected']);

        return redirect()->back()->with('success', 'Payment rejected successfully.');
    }
}

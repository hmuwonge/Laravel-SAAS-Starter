<?php

namespace App\Http\Controllers\Admin;

use App\Models\PayHereTransaction;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Routing\Controller;

class PayHereTransactionController extends Controller
{
    public function index()
    {
        $transactions = PayHereTransaction::with(['workspace', 'account'])
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return Inertia::render('retailsmart/SysControl/PayHereTransactions', [
            'transactions' => $transactions,
        ]);
    }

    public function show(PayHereTransaction $transaction)
    {
        $transaction->load(['workspace', 'account']);

        return Inertia::render('retailsmart/SysControl/PayHereTransactions', [
            'transaction' => $transaction,
        ]);
    }
}

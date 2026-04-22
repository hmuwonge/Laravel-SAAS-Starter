<?php

namespace App\Http\Controllers\Admin;

use App\Models\Workspace;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Routing\Controller;

class SubscriptionController extends Controller
{
    public function index()
    {
        $subscriptions = Workspace::with('owner')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return Inertia::render('retailsmart/SysControl/Subscriptions', [
            'subscriptions' => $subscriptions,
        ]);
    }

    public function show(Workspace $workspace)
    {
        $workspace->load(['owner', 'subscription']);

        return Inertia::render('retailsmart/SysControl/Subscriptions', [
            'subscription' => $workspace,
        ]);
    }

    public function cancel(Workspace $workspace)
    {
        $workspace->subscription->cancel();

        return redirect()->back()->with('success', 'Subscription cancelled successfully.');
    }

    public function resume(Workspace $workspace)
    {
        $workspace->subscription->resume();

        return redirect()->back()->with('success', 'Subscription resumed successfully.');
    }
}

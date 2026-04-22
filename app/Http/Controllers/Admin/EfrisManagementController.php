<?php

namespace App\Http\Controllers\Admin;

use App\Models\Workspace;
use App\Services\EfrisService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Routing\Controller;

class EfrisManagementController extends Controller
{
    protected $efrisService;

    public function __construct(EfrisService $efrisService)
    {
        $this->efrisService = $efrisService;
    }

    public function index()
    {
        $workspaces = Workspace::where('efris_enabled', true)->get();

        return Inertia::render('retailsmart/SysControl/EfrisManagement', [
            'workspaces' => $workspaces,
        ]);
    }

    public function sync(Workspace $workspace)
    {
        $this->efrisService->syncWorkspace($workspace);

        return redirect()->back()->with('success', 'EFRIS data synced successfully.');
    }
}

<?php

namespace App\Http\Controllers\Admin;

use App\Models\ErrorLog;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Routing\Controller;

class ErrorLogController extends Controller
{
    public function index()
    {
        $errorLogs = ErrorLog::with(['workspace', 'user'])
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return Inertia::render('retailsmart/SysControl/ErrorLogs', [
            'errorLogs' => $errorLogs,
        ]);
    }

    public function show(ErrorLog $errorLog)
    {
        $errorLog->load(['workspace', 'user']);

        return Inertia::render('retailsmart/SysControl/ErrorLogs', [
            'errorLog' => $errorLog,
        ]);
    }

    public function destroy(ErrorLog $errorLog)
    {
        $errorLog->delete();

        return redirect()->back()->with('success', 'Error log deleted successfully.');
    }
}

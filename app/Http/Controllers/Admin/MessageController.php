<?php

namespace App\Http\Controllers\Admin;

use App\Models\SystemMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Illuminate\Routing\Controller;

class MessageController extends Controller
{
    public function index()
    {
        $messages = SystemMessage::orderBy('created_at', 'desc')->paginate(20);

        return Inertia::render('retailsmart/SysControl/Messages', [
            'messages' => $messages,
        ]);
    }

    public function create()
    {
        return Inertia::render('retailsmart/SysControl/Messages');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'content' => 'required|string',
            'target_audience' => 'required|in:all,free,paid,trial',
            'is_active' => 'boolean',
        ]);

        SystemMessage::create($validated);

        return redirect()->route('admin.messages.index')->with('success', 'Message created successfully.');
    }

    public function show(SystemMessage $message)
    {
        return Inertia::render('retailsmart/SysControl/MessageDetail', [
            'message' => $message,
        ]);
    }

    public function sendEmail(SystemMessage $message)
    {
        // Logic to send email to all target audience
        Mail::raw($message->content, function($mail) use ($message) {
            $mail->subject($message->title);
        });

        return redirect()->back()->with('success', 'Email sent successfully.');
    }
}

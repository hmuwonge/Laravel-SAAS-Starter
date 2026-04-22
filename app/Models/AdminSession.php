<?php

namespace App\Models;

class AdminSession extends BaseModel
{
    protected $fillable = [
        'super_admin_id', 'session_token', 'ip_address',
        'user_agent', 'last_activity_at', 'expires_at',
    ];

    protected $casts = [
        'last_activity_at' => 'datetime',
        'expires_at' => 'datetime',
    ];
}

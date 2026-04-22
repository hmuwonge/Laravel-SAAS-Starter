<?php

namespace App\Models;

class AdminRateLimit extends BaseModel
{
    protected $fillable = [
        'ip_address', 'endpoint', 'request_count', 'window_start',
    ];

    protected $casts = [
        'window_start' => 'datetime',
    ];
}

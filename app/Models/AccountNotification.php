<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AccountNotification extends BaseModel
{
    use HasUuids;

    protected $table = 'account_notifications';

    protected $fillable = [
        'account_id', 'type', 'title', 'message', 'data', 'is_read', 'read_at',
    ];

    protected $casts = [
        'data' => 'array',
        'is_read' => 'boolean',
        'read_at' => 'datetime',
    ];

    public function account(): BelongsTo { return $this->belongsTo(Account::class); }
}

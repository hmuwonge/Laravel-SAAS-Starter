<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AiAlert extends BaseModel
{
    use HasUuids;

    protected $table = 'ai_alerts';

    protected $fillable = [
        'workspace_id',
        'alert_type',
        'severity',
        'module',
        'entity_type',
        'entity_id',
        'message',
        'data',
        'acknowledged',
        'acknowledged_at',
        'acknowledged_by',
    ];

    protected $casts = [
        'data' => 'array',
        'acknowledged' => 'boolean',
        'acknowledged_at' => 'datetime',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function acknowledgedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'acknowledged_by');
    }
}

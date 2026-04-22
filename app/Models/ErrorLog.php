<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ErrorLog extends BaseModel
{
    use HasUuids;

    protected $table = 'error_logs';

    protected $fillable = [
        'workspace_id', 'account_id', 'level', 'source', 'message',
        'description', 'reported_page', 'stack_trace', 'context',
        'resolution_status', 'resolution_notes', 'resolved_by',
        'resolved_at', 'occurrence_count', 'fingerprint',
    ];

    protected $casts = [
        'context' => 'array',
        'resolved_at' => 'datetime',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function account(): BelongsTo { return $this->belongsTo(Account::class); }
    public function resolvedBy(): BelongsTo { return $this->belongsTo(SuperAdmin::class, 'resolved_by'); }
}

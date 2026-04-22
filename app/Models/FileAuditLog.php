<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FileAuditLog extends BaseModel
{
    use HasUuids;

    protected $table = 'file_audit_logs';

    protected $fillable = [
        'file_id',
        'user_id',
        'action',
        'metadata',
        'ip_address',
        'created_at',
    ];

    protected $casts = [
        'metadata' => 'array',
    ];

    public function file(): BelongsTo
    {
        return $this->belongsTo(CollectionFile::class, 'file_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}

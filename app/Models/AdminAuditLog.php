<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AdminAuditLog extends BaseModel
{
    use HasFactory, HasUuids;

    protected $table = 'admin_audit_logs';

    protected $fillable = ['account_id', 'action', 'resource', 'resource_id', 'details', 'ip_address', 'user_agent'];

    protected $casts = ['details' => 'array'];

    public function account(): BelongsTo { return $this->belongsTo(Account::class); }
}

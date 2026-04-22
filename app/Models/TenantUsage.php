<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TenantUsage extends BaseModel
{
    protected $table = 'tenant_usage';
    protected $primaryKey = 'workspace_id';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'workspace_id', 'period_month', 'users_count', 'storage_used', 'api_calls'
    ];

    protected $casts = [
        'period_month' => 'date'
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
}

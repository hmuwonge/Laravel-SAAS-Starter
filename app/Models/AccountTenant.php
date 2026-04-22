<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AccountTenant extends BaseModel
{
    use HasFactory, HasUuids;

    protected $table = 'account_tenants';

    protected $fillable = [
        'account_id',
        'workspace_id',
        'role',
        'is_owner',
        'is_active',
        'invited_by',
        'accepted_at',
        'custom_role_id',
    ];

    protected $casts = [
        'is_owner' => 'boolean',
        'is_active' => 'boolean',
        'accepted_at' => 'datetime',
    ];

    public function account(): BelongsTo
    {
        return $this->belongsTo(Account::class);
    }

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }
}

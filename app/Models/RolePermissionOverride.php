<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RolePermissionOverride extends BaseModel
{
    use HasUuids;

    protected $table = 'role_permission_overrides';

    protected $fillable = [
        'custom_role_id', 'module', 'permission', 'is_granted',
    ];

    protected $casts = [
        'is_granted' => 'boolean',
    ];

    public function customRole(): BelongsTo { return $this->belongsTo(CustomRole::class); }
}

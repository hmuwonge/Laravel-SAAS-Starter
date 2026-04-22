<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ModuleAccess extends BaseModel
{
    use HasUuids;

    protected $table = 'module_access';

    protected $fillable = [
        'workspace_id', 'module_name', 'is_enabled', 'settings',
    ];

    protected $casts = [
        'is_enabled' => 'boolean',
        'settings' => 'array',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
}

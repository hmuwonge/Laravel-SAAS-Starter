<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WorkspaceConfig extends BaseModel
{
    use \App\Traits\, HasUuids;

    protected $table = 'workspace_configs';

    protected $fillable = [
        'workspace_id',
        'user_id',
        'layout',
        'blocks',
        'workspace_key',
    ];

    protected $casts = [
        'layout' => 'array',
        'blocks' => 'array',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}

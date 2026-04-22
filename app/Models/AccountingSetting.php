<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AccountingSetting extends BaseModel
{
    use HasUuids;

    protected $table = 'accounting_settings';

    protected $fillable = [
        'workspace_id',
        'key',
        'value',
    ];

    protected $casts = [
        'value' => 'array',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }
}

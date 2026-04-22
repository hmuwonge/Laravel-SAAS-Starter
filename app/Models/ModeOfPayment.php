<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ModeOfPayment extends BaseModel
{
    use HasUuids;

    protected $table = 'modes_of_payment';

    protected $fillable = [
        'workspace_id',
        'name',
        'method_key',
        'default_account_id',
        'is_enabled',
        'is_system',
    ];

    protected $casts = [
        'is_enabled' => 'boolean',
        'is_system' => 'boolean',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function defaultAccount(): BelongsTo
    {
        return $this->belongsTo(ChartOfAccount::class, 'default_account_id');
    }
}

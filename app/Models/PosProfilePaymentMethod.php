<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PosProfilePaymentMethod extends BaseModel
{
    use HasUuids;

    protected $table = 'pos_profile_payment_methods';

    protected $fillable = [
        'workspace_id',
        'pos_profile_id',
        'payment_method',
        'is_default',
        'allow_in_returns',
        'sort_order',
        'account_id',
    ];

    protected $casts = [
        'is_default' => 'boolean',
        'allow_in_returns' => 'boolean',
        'sort_order' => 'integer',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function posProfile(): BelongsTo
    {
        return $this->belongsTo(PosProfile::class, 'pos_profile_id');
    }

    public function account(): BelongsTo
    {
        return $this->belongsTo(ChartOfAccount::class, 'account_id');
    }
}

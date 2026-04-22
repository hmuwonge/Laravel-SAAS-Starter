<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LoyaltyTier extends BaseModel
{
    use HasUuids;
    protected $table = 'loyalty_tiers';
    protected $fillable = ['workspace_id', 'name', 'tier', 'min_points', 'earn_rate', 'redeem_rate', 'is_active'];
    protected $casts = ['min_points' => 'integer', 'earn_rate' => 'decimal:2', 'redeem_rate' => 'decimal:2', 'is_active' => 'boolean'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
}

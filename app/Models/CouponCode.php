<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CouponCode extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'coupon_codes';

    protected $fillable = [
        'workspace_id',
        'code',
        'description',
        'discount_type',
        'discount_value',
        'max_uses',
        'max_uses_per_account',
        'times_used',
        'valid_from',
        'valid_until',
        'is_active',
        'applicable_tiers',
        'min_billing_cycle',
    ];

    protected $casts = [
        'discount_value' => 'decimal:2',
        'valid_from' => 'datetime',
        'valid_until' => 'datetime',
        'is_active' => 'boolean',
        'applicable_tiers' => 'array',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function isValid(): bool
    {
        if (!$this->is_active) return false;
        if ($this->valid_from && $this->valid_from->isFuture()) return false;
        if ($this->valid_until && $this->valid_until->isPast()) return false;
        if ($this->max_uses && $this->times_used >= $this->max_uses) return false;

        return true;
    }
}

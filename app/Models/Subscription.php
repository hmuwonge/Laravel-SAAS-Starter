<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Subscription extends BaseModel
{
    use HasUuids;

    protected $table = 'subscriptions';

    protected $fillable = [
        'workspace_id', 'billing_account_id', 'tier_id', 'status',
        'trial_started_at', 'trial_ends_at', 'trial_days',
        'billing_cycle', 'started_at', 'expires_at', 'cancelled_at',
        'current_period_start', 'current_period_end', 'cancel_at_period_end',
    ];

    protected $casts = [
        'trial_started_at' => 'datetime',
        'trial_ends_at' => 'datetime',
        'trial_days' => 'integer',
        'started_at' => 'datetime',
        'expires_at' => 'datetime',
        'cancelled_at' => 'datetime',
        'current_period_start' => 'datetime',
        'current_period_end' => 'datetime',
        'cancel_at_period_end' => 'boolean',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function billingAccount(): BelongsTo
    {
        return $this->belongsTo(Account::class, 'billing_account_id');
    }

    public function tier(): BelongsTo
    {
        return $this->belongsTo(PricingTier::class);
    }

    /**
     * Check if the trial period is active
     */
    public function isTrialActive(): bool
    {
        if ($this->status !== 'trial') {
            return false;
        }

        if (! $this->trial_ends_at) {
            return true;
        }

        return now()->lessThan($this->trial_ends_at);
    }

    /**
     * Get remaining trial days
     */
    public function getTrialDaysRemaining(): int
    {
        if (! $this->isTrialActive()) {
            return 0;
        }

        if (! $this->trial_ends_at) {
            return $this->trial_days ?? 7;
        }

        return max(0, now()->diffInDays($this->trial_ends_at, false));
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Tenant extends BaseModel
{
    use HasFactory, HasUuids;

    protected $table = 'tenants';

    protected $fillable = [
        'name',
        'slug',
        'email',
        'phone',
        'address',
        'logo_url',
        'logo_size',
        'business_type',
        'country',
        'currency',
        'date_format',
        'time_format',
        'timezone',
        'plan',
        'plan_expires_at',
        'status',
        'settings',
        'tax_rate',
        'tax_inclusive',
        'ai_enabled',
        'ai_consent_accepted_at',
        'efris_enabled',
        'efris_tin',
        'efris_token',
        'primary_owner_id',
        'setup_completed_at',
        'locked_at',
        'locked_reason',
        'deletion_scheduled_at',
        'last_warning_sent_at',
        'trial_started_at',
        'trial_days',
    ];

    protected $casts = [
        'settings' => 'array',
        'tax_rate' => 'decimal:2',
        'tax_inclusive' => 'boolean',
        'ai_enabled' => 'boolean',
        'efris_enabled' => 'boolean',
        'plan_expires_at' => 'datetime',
        'setup_completed_at' => 'datetime',
        'locked_at' => 'datetime',
        'deletion_scheduled_at' => 'datetime',
        'last_warning_sent_at' => 'datetime',
        'trial_started_at' => 'datetime',
        'trial_days' => 'integer',
    ];

    public function owner(): BelongsTo
    {
        return $this->belongsTo(Account::class, 'primary_owner_id');
    }

    public function subscription(): HasOne
    {
        return $this->hasOne(Subscription::class, 'workspace_id');
    }

    public function usage(): HasOne
    {
        return $this->hasOne(TenantUsage::class, 'workspace_id');
    }

    public function accountTenants(): HasMany
    {
        return $this->hasMany(AccountWorkspace::class);
    }

    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }

    public function customers(): HasMany
    {
        return $this->hasMany(Customer::class);
    }

    public function categories(): HasMany
    {
        return $this->hasMany(Category::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(Item::class);
    }

    public function sales(): HasMany
    {
        return $this->hasMany(Sale::class);
    }

    public function inventoryLocations(): HasMany
    {
        return $this->hasMany(InventoryLocation::class);
    }

    public function modesOfPayment(): HasMany
    {
        return $this->hasMany(ModesOfPayment::class);
    }

    public function warehouses(): HasMany
    {
        return $this->hasMany(Warehouse::class);
    }

    public function suppliers(): HasMany
    {
        return $this->hasMany(Supplier::class);
    }

    public function purchases(): HasMany
    {
        return $this->hasMany(Purchase::class);
    }

    public function posProfiles(): HasMany
    {
        return $this->hasMany(PosProfile::class);
    }

    public function settings(): HasMany
    {
        return $this->hasMany(Setting::class);
    }

    public function isActive(): bool
    {
        return $this->status === 'active';
    }

    public function isLocked(): bool
    {
        return $this->status === 'locked';
    }

    public function isTrial(): bool
    {
        return $this->status === 'trial';
    }

    /**
     * Check if the tenant's trial period is active
     */
    public function isTrialActive(): bool
    {
        if ($this->status !== 'trial') {
            return false;
        }

        $subscription = $this->subscription;

        if (!$subscription) {
            return false;
        }

        return $subscription->isTrialActive();
    }

    /**
     * Get the trial end date
     */
    public function getTrialEndsAt(): ?\DateTime
    {
        $subscription = $this->subscription;

        if (!$subscription) {
            return null;
        }

        return $subscription->trial_ends_at;
    }

    /**
     * Get remaining trial days
     */
    public function getTrialDaysRemaining(): int
    {
        $subscription = $this->subscription;

        if (!$subscription) {
            return 0;
        }

        return $subscription->getTrialDaysRemaining();
    }
}

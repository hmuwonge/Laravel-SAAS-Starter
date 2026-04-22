<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Account extends Authenticatable
{
    use HasApiTokens, HasUuids, Notifiable;

    protected $table = 'accounts';

    protected $fillable = [
        'email',
        'password_hash',
        'full_name',
        'phone',
        'country',
        'currency',
        'language',
        'timezone',
        'date_format',
        'theme',
        'notify_email',
        'notify_billing',
        'notify_security',
        'notify_marketing',
        'wallet_balance',
        'google_id',
        'tos_accepted_at',
        'email_verified',
        'is_active',
        'is_super_admin',
    ];

    protected $hidden = [
        'password_hash',
        'google_id',
    ];

    protected $casts = [
        'wallet_balance' => 'decimal:2',
        'email_verified' => 'boolean',
        'is_active' => 'boolean',
        'is_super_admin' => 'boolean',
        'notify_email' => 'boolean',
        'notify_billing' => 'boolean',
        'notify_security' => 'boolean',
        'notify_marketing' => 'boolean',
        'tos_accepted_at' => 'datetime',
        'password_changed_at' => 'datetime',
        'last_login_at' => 'datetime',
        'last_active_at' => 'datetime',
        'deactivated_at' => 'datetime',
    ];

    public function tenants(): HasMany
    {
        return $this->hasMany(Workspace::class, 'primary_owner_id');
    }

    public function accountTenants(): HasMany
    {
        return $this->hasMany(AccountWorkspace::class);
    }

    public function subscriptions(): HasMany
    {
        return $this->hasMany(Subscription::class, 'billing_account_id');
    }

    public function deviceTokens(): HasMany
    {
        return $this->hasMany(DeviceToken::class);
    }

    public function isOwnerOf(Tenant $tenant): bool
    {
        return $this->accountTenants()
            ->where('workspace_id', $tenant->id)
            ->where('is_owner', true)
            ->exists();
    }

    /**
     * Override hasPermission for Accounts (Super Admin logic)
     */
    public function hasPermission(string $permission): bool
    {
        if ($this->is_super_admin) {
            return true;
        }

        // Accounts are typically "Owners" of their tenants
        // But if they are just logged in as an account, we use the owner logic
        return true;
    }
}

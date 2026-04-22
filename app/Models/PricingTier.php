<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PricingTier extends BaseModel
{
    use HasUuids;

    protected $table = 'pricing_tiers';

    protected $fillable = [
        'name', 'display_name', 'price_monthly', 'price_yearly',
        'currency', 'efris_enabled', 'max_users', 'max_sales_monthly',
        'max_database_bytes', 'max_file_storage_bytes',
        'features', 'is_active', 'is_popular', 'sort_order'
    ];

    protected $casts = [
        'price_monthly' => 'decimal:2',
        'price_yearly' => 'decimal:2',
        'max_users' => 'integer',
        'max_sales_monthly' => 'integer',
        'max_database_bytes' => 'integer',
        'max_file_storage_bytes' => 'integer',
        'sort_order' => 'integer',
        'efris_enabled' => 'boolean',
        'features' => 'array',
        'is_active' => 'boolean',
        'is_popular' => 'boolean',
    ];

    public function subscriptions(): HasMany
    {
        return $this->hasMany(Subscription::class, 'tier_id');
    }
}

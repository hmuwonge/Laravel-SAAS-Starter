<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PosProfile extends BaseModel
{
    use HasUuids;
    protected $table = 'pos_profiles';
    protected $fillable = [
        'workspace_id',
        'name',
        'code',
        'is_default',
        'warehouse_id',
        'cost_center_id',
        'default_customer_id',
        'apply_discount_on',
        'allow_rate_change',
        'allow_discount_change',
        'max_discount_percent',
        'allow_negative_stock',
        'validate_stock_on_save',
        'default_payment_method',
        'allow_credit_sale',
        'status',
    ];

    protected $casts = [
        'is_default' => 'boolean',
        'allow_rate_change' => 'boolean',
        'allow_discount_change' => 'boolean',
        'allow_negative_stock' => 'boolean',
        'validate_stock_on_save' => 'boolean',
        'allow_credit_sale' => 'boolean',
        'max_discount_percent' => 'decimal:2',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function warehouse(): BelongsTo { return $this->belongsTo(Warehouse::class); }
    public function costCenter(): BelongsTo { return $this->belongsTo(CostCenter::class, 'cost_center_id'); }

    public function posProfileUsers(): HasMany
    {
        return $this->hasMany(PosProfileUser::class, 'pos_profile_id');
    }

    public function paymentMethods(): HasMany
    {
        return $this->hasMany(PosProfilePaymentMethod::class, 'pos_profile_id');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FinancingOption extends BaseModel
{
    use HasUuids;

    protected $table = 'financing_options';

    protected $fillable = [
        'workspace_id', 'vehicle_inventory_id', 'finance_company', 'down_payment',
        'monthly_payment', 'payment_term', 'interest_rate', 'apr', 'is_active',
    ];

    protected $casts = [
        'down_payment' => 'decimal:2',
        'monthly_payment' => 'decimal:2',
        'payment_term' => 'integer',
        'interest_rate' => 'decimal:2',
        'apr' => 'decimal:2',
        'is_active' => 'boolean',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function vehicleInventory(): BelongsTo { return $this->belongsTo(VehicleInventory::class, 'vehicle_inventory_id'); }
}

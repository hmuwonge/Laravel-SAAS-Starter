<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class VehicleExpense extends BaseModel
{
    use HasUuids;

    protected $table = 'vehicle_expenses';

    protected $fillable = [
        'workspace_id', 'vehicle_inventory_id', 'expense_type', 'amount', 'expense_date',
        'description', 'reference', 'created_by',
    ];

    protected $casts = [
        'expense_date' => 'date',
        'amount' => 'decimal:2',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function vehicleInventory(): BelongsTo { return $this->belongsTo(VehicleInventory::class, 'vehicle_inventory_id'); }
    public function createdBy(): BelongsTo { return $this->belongsTo(User::class, 'created_by'); }
}

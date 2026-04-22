<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class VehicleInventory extends BaseModel
{
    use HasUuids;
    protected $table = 'vehicle_inventory';
    protected $fillable = [
        'workspace_id', 'vin', 'stock_no', 'make_id', 'model_id', 'year', 'color', 'fuel_type',
        'transmission', 'features', 'photos', 'cost_price', 'selling_price', 'status', 'notes',
    ];
    protected $casts = [
        'year' => 'integer', 'cost_price' => 'decimal:2', 'selling_price' => 'decimal:2',
        'features' => 'array', 'photos' => 'array',
    ];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function make(): BelongsTo { return $this->belongsTo(VehicleMake::class, 'make_id'); }
}

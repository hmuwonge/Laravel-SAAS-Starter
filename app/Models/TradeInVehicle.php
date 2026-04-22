<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TradeInVehicle extends BaseModel
{
    use HasUuids;

    protected $table = 'trade_in_vehicles';

    protected $fillable = [
        'workspace_id', 'customer_id', 'make_id', 'model_id', 'year', 'chassis_no',
        'mileage', 'condition', 'appraised_value', 'trade_in_value', 'status',
        'notes',
    ];

    protected $casts = [
        'mileage' => 'integer',
        'appraised_value' => 'decimal:2',
        'trade_in_value' => 'decimal:2',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function customer(): BelongsTo { return $this->belongsTo(Customer::class); }
    public function make(): BelongsTo { return $this->belongsTo(VehicleMake::class, 'make_id'); }
    public function model(): BelongsTo { return $this->belongsTo(VehicleModel::class, 'model_id'); }
}

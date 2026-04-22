<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Vehicle extends BaseModel
{
    use HasUuids;
    protected $table = 'vehicles';
    protected $fillable = [
        'workspace_id', 'customer_id', 'make_id', 'model_id', 'registration_no', 'chassis_no', 'engine_no',
        'manufacture_year', 'color', 'mileage', 'mileage_unit', 'status', 'notes',
    ];
    protected $casts = ['manufacture_year' => 'integer', 'mileage' => 'decimal:2'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function customer(): BelongsTo { return $this->belongsTo(Customer::class); }
    public function make(): BelongsTo { return $this->belongsTo(VehicleMake::class, 'make_id'); }
    public function sales(): HasMany { return $this->hasMany(Sale::class); }
}

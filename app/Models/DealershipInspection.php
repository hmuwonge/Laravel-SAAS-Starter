<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DealershipInspection extends BaseModel
{
    use HasUuids;

    protected $table = 'dealership_inspections';

    protected $fillable = [
        'workspace_id', 'vehicle_inventory_id', 'inspection_no', 'inspector_name',
        'inspection_date', 'overall_condition', 'exterior_score', 'interior_score',
        'engine_score', 'test_drive_score', 'findings', 'recommendation', 'next_service_due',
    ];

    protected $casts = [
        'inspection_date' => 'date',
        'next_service_due' => 'date',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function vehicleInventory(): BelongsTo { return $this->belongsTo(VehicleInventory::class, 'vehicle_inventory_id'); }
}

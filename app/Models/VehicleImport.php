<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class VehicleImport extends BaseModel
{
    use HasUuids, \App\Traits\;

    protected $table = 'vehicle_imports';

    protected $fillable = [
        'workspace_id',
        'vehicle_id',
        'import_reference',
        'cif_value',
        'duty_paid',
        'taxes_paid',
        'total_cost',
        'import_date',
        'status',
        'notes',
    ];

    protected $casts = [
        'cif_value' => 'decimal:2',
        'duty_paid' => 'decimal:2',
        'taxes_paid' => 'decimal:2',
        'total_cost' => 'decimal:2',
        'import_date' => 'date',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function vehicle(): BelongsTo
    {
        return $this->belongsTo(Vehicle::class);
    }
}

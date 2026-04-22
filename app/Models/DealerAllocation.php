<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DealerAllocation extends BaseModel
{
    use HasUuids;

    protected $table = 'dealer_allocations';

    protected $fillable = [
        'workspace_id', 'vehicle_import_id', 'dealer_id', 'allocation_date',
        'allocation_price', 'status', 'delivery_date', 'notes',
    ];

    protected $casts = [
        'allocation_date' => 'date',
        'delivery_date' => 'date',
        'allocation_price' => 'decimal:2',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function vehicleImport(): BelongsTo { return $this->belongsTo(VehicleImport::class, 'vehicle_import_id'); }
    public function dealer(): BelongsTo { return $this->belongsTo(Dealer::class); }
}

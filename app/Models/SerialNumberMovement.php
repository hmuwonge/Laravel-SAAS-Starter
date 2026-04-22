<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SerialNumberMovement extends BaseModel
{
    use HasUuids;

    protected $table = 'serial_number_movements';

    protected $fillable = [
        'workspace_id', 'serial_number_id', 'transaction_type', 'reference_type',
        'reference_id', 'warehouse_id', 'notes', 'created_at',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function serialNumber(): BelongsTo { return $this->belongsTo(ItemSerialNumber::class, 'serial_number_id'); }
    public function warehouse(): BelongsTo { return $this->belongsTo(Warehouse::class); }
}

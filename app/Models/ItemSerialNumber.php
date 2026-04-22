<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ItemSerialNumber extends BaseModel
{
    use HasUuids;
    protected $table = 'item_serial_numbers';
    protected $fillable = ['workspace_id', 'item_id', 'warehouse_id', 'serial_number', 'status', 'warranty_start_date', 'warranty_end_date'];
    protected $casts = [
        'warranty_start_date' => 'date',
        'warranty_end_date' => 'date'
    ];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function item(): BelongsTo { return $this->belongsTo(Item::class); }
}

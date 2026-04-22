<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class HeldSale extends BaseModel
{
    use HasUuids;

    protected $table = 'held_sales';

    protected $fillable = [
        'workspace_id', 'hold_number', 'customer_id', 'vehicle_id', 'warehouse_id',
        'customer_name', 'vehicle_plate', 'vehicle_description', 'cart_items', 'subtotal', 'notes', 'held_by', 'expires_at',
    ];

    protected $casts = [
        'cart_items' => 'array',
        'subtotal' => 'decimal:2',
        'expires_at' => 'datetime'
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function customer(): BelongsTo { return $this->belongsTo(Customer::class); }
    public function heldBy(): BelongsTo { return $this->belongsTo(User::class, 'held_by'); }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WorkOrderService extends BaseModel
{
    use HasUuids;

    protected $table = 'work_order_services';

    protected $fillable = [
        'work_order_id',
        'service_name',
        'description',
        'labor_cost',
        'tax_rate',
        'tax_amount',
        'total',
    ];

    protected $casts = [
        'labor_cost' => 'decimal:2',
        'tax_rate' => 'decimal:2',
        'tax_amount' => 'decimal:2',
        'total' => 'decimal:2',
    ];

    public function workOrder(): BelongsTo
    {
        return $this->belongsTo(WorkOrder::class, 'work_order_id');
    }
}

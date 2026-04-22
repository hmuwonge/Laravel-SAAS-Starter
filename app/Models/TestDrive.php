<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TestDrive extends BaseModel
{
    use HasUuids;
    protected $table = 'test_drives';
    protected $fillable = ['workspace_id', 'vehicle_inventory_id', 'customer_id', 'customer_name', 'customer_phone', 'scheduled_date', 'scheduled_time', 'duration_minutes', 'status', 'salesperson_id', 'notes'];
    protected $casts = [
        'scheduled_date' => 'date',
        'scheduled_time' => 'time',
        'duration_minutes' => 'integer'
    ];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function customer(): BelongsTo { return $this->belongsTo(Customer::class); }
    public function salesperson(): BelongsTo { return $this->belongsTo(User::class, 'salesperson_id'); }
}

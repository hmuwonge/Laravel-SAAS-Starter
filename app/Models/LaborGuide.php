<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LaborGuide extends BaseModel
{
    use HasUuids;

    protected $table = 'labor_guides';

    protected $fillable = [
        'workspace_id',
        'service_type_id',
        'labor_hours',
        'labor_rate',
        'description',
    ];

    protected $casts = [
        'labor_hours' => 'decimal:2',
        'labor_rate' => 'decimal:2',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }
}

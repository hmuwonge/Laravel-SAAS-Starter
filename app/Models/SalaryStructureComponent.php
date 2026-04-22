<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SalaryStructureComponent extends BaseModel
{
    use HasUuids;

    protected $table = 'salary_structure_components';

    protected $fillable = [
        'structure_id', 'component_id', 'amount', 'is_active',
        'override_formula', 'override_amount', 'sort_order',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'override_amount' => 'decimal:2',
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    public function structure(): BelongsTo { return $this->belongsTo(SalaryStructure::class, 'structure_id'); }
    public function component(): BelongsTo { return $this->belongsTo(SalaryComponent::class, 'component_id'); }
}

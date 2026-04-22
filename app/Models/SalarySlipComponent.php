<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SalarySlipComponent extends BaseModel
{
    use HasUuids;

    protected $table = 'salary_slip_components';

    protected $fillable = [
        'salary_slip_id', 'component_id', 'component_type', 'amount',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
    ];

    public function salarySlip(): BelongsTo { return $this->belongsTo(SalarySlip::class, 'salary_slip_id'); }
    public function component(): BelongsTo { return $this->belongsTo(SalaryComponent::class, 'component_id'); }
}

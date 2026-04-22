<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AdvanceRecoveryRecord extends BaseModel
{
    use HasUuids;

    protected $table = 'advance_recovery_records';

    protected $fillable = [
        'workspace_id', 'advance_id', 'salary_slip_id', 'amount', 'recovery_date',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'recovery_date' => 'date',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function advance(): BelongsTo { return $this->belongsTo(EmployeeAdvance::class, 'advance_id'); }
    public function salarySlip(): BelongsTo { return $this->belongsTo(SalarySlip::class, 'salary_slip_id'); }
}

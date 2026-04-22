<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class EmployeeAdvance extends BaseModel
{
    use HasUuids;

    protected $table = 'employee_advances';

    protected $fillable = [
        'workspace_id', 'advance_no', 'employee_profile_id', 'user_id',
        'amount', 'paid_amount', 'balance', 'repayment_months', 'monthly_deduction',
        'status', 'notes', 'requested_at', 'approved_at', 'approved_by',
        'approval_notes', 'disbursed_at', 'disbursed_by', 'disbursement_method',
        'disbursement_reference', 'cancelled_at', 'cancelled_by', 'cancellation_reason',
        'journal_entry_id', 'created_by',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'paid_amount' => 'decimal:2',
        'balance' => 'decimal:2',
        'monthly_deduction' => 'decimal:2',
        'requested_at' => 'datetime',
        'approved_at' => 'datetime',
        'disbursed_at' => 'datetime',
        'cancelled_at' => 'datetime',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function employeeProfile(): BelongsTo { return $this->belongsTo(EmployeeProfile::class, 'employee_profile_id'); }
    public function requestedBy(): BelongsTo { return $this->belongsTo(User::class, 'created_by'); }
    public function recoveries(): HasMany { return $this->hasMany(AdvanceRecoveryRecord::class, 'advance_id'); }
}

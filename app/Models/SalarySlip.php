<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;

class SalarySlip extends BaseModel
{
    use HasUuids;
    
    protected $fillable = [
        'workspace_id', 'slip_no', 'employee_profile_id', 'user_id', 'employee_name',
        'payroll_month', 'payroll_year', 'start_date', 'end_date',
        'total_working_days', 'payment_days',
        'base_salary', 'gross_pay', 'total_deductions', 'total_employer_contributions',
        'net_pay', 'commission_amount', 'advance_deduction',
        'salary_structure_id', 'salary_structure_name',
        'payroll_run_id', 'status', 'created_by',
    ];

    protected $casts = [
        'base_salary' => 'decimal:2',
        'gross_pay' => 'decimal:2',
        'total_deductions' => 'decimal:2',
        'total_employer_contributions' => 'decimal:2',
        'net_pay' => 'decimal:2',
        'commission_amount' => 'decimal:2',
        'advance_deduction' => 'decimal:2',
        'total_working_days' => 'decimal:2',
        'payment_days' => 'decimal:2',
        'payroll_month' => 'integer',
        'payroll_year' => 'integer',
        'is_active' => 'boolean',
    ];

    public function employee()
    {
        return $this->belongsTo(EmployeeProfile::class, 'employee_profile_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function components()
    {
        return $this->hasMany(SalarySlipComponent::class, 'salary_slip_id');
    }

    public function payrollRun()
    {
        return $this->belongsTo(PayrollRun::class, 'payroll_run_id');
    }
}

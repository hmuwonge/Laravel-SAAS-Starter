<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;

class PayrollRun extends BaseModel
{
    use HasUuids;
    
    protected $fillable = [
        'workspace_id', 'run_no', 'payroll_month', 'payroll_year',
        'employment_types', 'departments',
        'total_employees', 'total_gross_pay', 'total_deductions',
        'total_employer_contributions', 'total_net_pay', 'total_commissions',
        'status', 'created_by',
    ];

    protected $casts = [
        'payroll_month' => 'integer',
        'payroll_year' => 'integer',
        'total_employees' => 'integer',
        'total_gross_pay' => 'decimal:2',
        'total_deductions' => 'decimal:2',
        'total_employer_contributions' => 'decimal:2',
        'total_net_pay' => 'decimal:2',
        'total_commissions' => 'decimal:2',
        'employment_types' => 'array',
        'departments' => 'array',
    ];

    public function salarySlips()
    {
        return $this->hasMany(SalarySlip::class, 'payroll_run_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}

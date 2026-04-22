<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class EmployeeProfile extends BaseModel
{
    use HasUuids;
    
    protected $table = 'employee_profiles';
    
    protected $fillable = [
        'workspace_id',
        'user_id',
        'employee_name',
        'employee_code',
        'employment_type',
        'employment_status',
        'department',
        'designation',
        'hire_date',
        'confirmation_date',
        'termination_date',
        'base_salary',
        'salary_frequency',
        'bank_name',
        'bank_branch',
        'bank_account_number',
        'bank_account_name',
        'bank_routing_number',
        'tax_id',
        'tax_id_type',
        'social_security_id',
        'social_security_id_type',
        'employer_contribution_id',
        'employer_contribution_id_type',
        'date_of_birth',
        'gender',
        'emergency_contact_name',
        'emergency_contact_phone',
        'address',
        'salary_structure_id',
        'shift_schedule_id',
        'is_clocked_in',
        'notes',
    ];
    
    protected $casts = [
        'hire_date' => 'date',
        'confirmation_date' => 'date',
        'termination_date' => 'date',
        'date_of_birth' => 'date',
        'base_salary' => 'decimal:2',
    ];
    
    public function workspace(): BelongsTo 
    { 
        return $this->belongsTo(Workspace::class); 
    }
    
    public function user(): BelongsTo 
    { 
        return $this->belongsTo(User::class); 
    }
    
    public function salaryStructure(): BelongsTo 
    { 
        return $this->belongsTo(SalaryStructure::class, 'salary_structure_id'); 
    }
    
    public function shiftSchedule(): BelongsTo 
    { 
        return $this->belongsTo(ShiftSchedule::class, 'shift_schedule_id'); 
    }
    
    public function attendanceLogs(): HasMany 
    { 
        return $this->hasMany(AttendanceLog::class, 'employee_id'); 
    }
    
    public function salarySlips(): HasMany 
    { 
        return $this->hasMany(SalarySlip::class, 'employee_profile_id'); 
    }
    
    public function advances(): HasMany 
    { 
        return $this->hasMany(EmployeeAdvance::class, 'employee_profile_id'); 
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;

class SalaryComponent extends BaseModel
{
    use HasUuids;
    
    protected $fillable = [
        'workspace_id', 'name', 'abbreviation', 'component_type',
        'formula_expression', 'default_amount', 'is_statutory',
        'is_flexible_benefit', 'depends_on_payment_days',
        'do_not_include_in_total', 'is_payable_by_employer',
        'expense_account_id', 'payable_account_id', 'description',
        'sort_order', 'is_active',
    ];

    protected $casts = [
        'default_amount' => 'decimal:2',
        'is_statutory' => 'boolean',
        'is_flexible_benefit' => 'boolean',
        'depends_on_payment_days' => 'boolean',
        'do_not_include_in_total' => 'boolean',
        'is_payable_by_employer' => 'boolean',
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GLEntry extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'gl_entries';

    protected $fillable = [
        'workspace_id',
        'account_id',
        'fiscal_year_id',
        'cost_center_id',
        'posting_date',
        'debit',
        'credit',
        'party_type',
        'party_id',
        'voucher_type',
        'voucher_id',
        'voucher_number',
        'against_voucher_type',
        'against_voucher_id',
        'remarks',
        'is_opening',
    ];

    protected $casts = [
        'posting_date' => 'date',
        'debit' => 'decimal:2',
        'credit' => 'decimal:2',
        'is_opening' => 'boolean',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function account(): BelongsTo
    {
        return $this->belongsTo(ChartOfAccount::class, 'account_id');
    }

    public function fiscalYear(): BelongsTo
    {
        return $this->belongsTo(FiscalYear::class);
    }

    public function costCenter(): BelongsTo
    {
        return $this->belongsTo(CostCenter::class);
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AccountingSettings extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'accounting_settings';

    protected $fillable = [
        'workspace_id',
        'default_receivable_account_id',
        'default_payable_account_id',
        'default_income_account_id',
        'default_cash_account_id',
        'default_bank_account_id',
        'default_tax_account_id',
        'default_cogs_account_id',
        'default_stock_account_id',
        'default_round_off_account_id',
        'default_advance_received_account_id',
        'default_cost_center_id',
        'default_stock_adjustment_account_id',
        'default_wip_account_id',
        'default_gift_card_liability_account_id',
        'default_cash_over_short_account_id',
        'auto_post_sales',
        'auto_post_purchases',
    ];

    protected $casts = [
        'auto_post_sales' => 'boolean',
        'auto_post_purchases' => 'boolean',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }
}

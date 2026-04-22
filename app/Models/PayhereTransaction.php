<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class PayhereTransaction extends BaseModel
{
    use HasUuids, SoftDeletes;

    protected $table = 'payhere_transactions';

    protected $fillable = [
        'workspace_id', 'account_id', 'subscription_id',
        'payhere_order_id', 'payhere_payment_id',
        'amount', 'currency', 'status', 'payment_method',
        'customer_email', 'customer_phone', 'payment_details',
        'paid_at',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'payment_details' => 'array',
        'paid_at' => 'datetime',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function account(): BelongsTo { return $this->belongsTo(Account::class); }
    public function subscription(): BelongsTo { return $this->belongsTo(Subscription::class); }
}

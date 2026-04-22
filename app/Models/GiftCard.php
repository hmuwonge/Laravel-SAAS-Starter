<?php

namespace App\Models;

class GiftCard extends BaseModel
{
    protected $fillable = [
        'workspace_id', 'card_number', 'current_balance', 'initial_balance',
        'customer_id', 'status', 'expiry_date',
    ];

    protected $casts = [
        'expiry_date' => 'date',
    ];
}

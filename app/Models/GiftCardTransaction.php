<?php

namespace App\Models;

class GiftCardTransaction extends BaseModel
{
    protected $fillable = [
        'workspace_id', 'gift_card_id', 'sale_id',
        'amount', 'type', 'balance_before', 'balance_after',
    ];
}

<?php

namespace App\Models;

class TaxTemplateItem extends BaseModel
{
    protected $fillable = [
        'tax_template_id', 'tax_name', 'rate',
        'account_id', 'included_in_price',
    ];

    protected $casts = [
        'rate' => 'float',
        'included_in_price' => 'boolean',
    ];
}

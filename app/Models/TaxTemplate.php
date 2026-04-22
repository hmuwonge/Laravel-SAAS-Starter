<?php

namespace App\Models;

class TaxTemplate extends BaseModel
{
    protected $fillable = ['workspace_id', 'name', 'is_active'];

    public function taxTemplateItems()
    {
        return $this->hasMany(TaxTemplateItem::class);
    }
}

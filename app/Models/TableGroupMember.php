<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TableGroupMember extends BaseModel
{
    use HasUuids;

    protected $table = 'table_group_members';

    protected $fillable = [
        'table_group_id', 'table_id',
    ];

    public function tableGroup(): BelongsTo { return $this->belongsTo(TableGroup::class); }
    public function table(): BelongsTo { return $this->belongsTo(RestaurantTable::class, 'table_id'); }
}

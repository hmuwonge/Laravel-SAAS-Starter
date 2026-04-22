<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TableGroup extends BaseModel
{
    use HasUuids;
    protected $table = 'table_groups';
    protected $fillable = ['workspace_id', 'name', 'combined_capacity', 'status', 'server_id', 'notes'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function tables(): HasMany { return $this->hasMany(RestaurantTable::class, 'table_group_id'); }
}

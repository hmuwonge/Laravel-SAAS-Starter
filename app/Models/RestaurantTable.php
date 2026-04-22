<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RestaurantTable extends BaseModel
{
    use HasUuids;
    protected $table = 'restaurant_tables';
    protected $fillable = ['workspace_id', 'name', 'area', 'capacity', 'status', 'position_x', 'position_y', 'is_active', 'server_id'];
    protected $casts = ['capacity' => 'integer', 'position_x' => 'integer', 'position_y' => 'integer', 'is_active' => 'boolean'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
}

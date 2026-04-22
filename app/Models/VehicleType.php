<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class VehicleType extends BaseModel
{
    use HasFactory, HasUuids;

    protected $table = 'vehicle_types';

    protected $fillable = ['workspace_id', 'name', 'body_type', 'description', 'wheel_count', 'is_system_default', 'is_active'];

    protected $casts = ['is_system_default' => 'boolean', 'is_active' => 'boolean'];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
}

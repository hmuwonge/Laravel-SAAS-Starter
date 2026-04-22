<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class VehicleModel extends BaseModel
{
    use HasUuids;
    protected $table = 'vehicle_models';
    protected $fillable = ['workspace_id', 'make_id', 'name', 'vehicle_type', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function make(): BelongsTo { return $this->belongsTo(VehicleMake::class, 'make_id'); }
}

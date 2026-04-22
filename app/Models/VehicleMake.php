<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class VehicleMake extends BaseModel
{
    use HasUuids;
    protected $table = 'vehicle_makes';
    protected $fillable = ['workspace_id', 'name', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function models(): HasMany { return $this->hasMany(VehicleModel::class, 'make_id'); }
}

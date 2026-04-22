<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ServiceTypeGroup extends BaseModel
{
    use HasUuids;
    protected $table = 'service_type_groups';
    protected $fillable = ['workspace_id', 'name', 'description', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function serviceTypes(): HasMany { return $this->hasMany(ServiceType::class, 'group_id'); }
}

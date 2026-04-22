<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ServiceType extends BaseModel
{
    use HasUuids;
    protected $table = 'service_types';
    protected $fillable = ['workspace_id', 'group_id', 'name', 'description', 'default_duration', 'default_labor_cost', 'is_active'];
    protected $casts = ['default_duration' => 'integer', 'default_labor_cost' => 'decimal:2', 'is_active' => 'boolean'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function group(): BelongsTo { return $this->belongsTo(ServiceTypeGroup::class, 'group_id'); }
}

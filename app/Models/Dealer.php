<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Dealer extends BaseModel
{
    use HasUuids;
    protected $table = 'dealers';
    protected $fillable = ['workspace_id', 'name', 'code', 'address', 'phone', 'email', 'contact_person', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
}

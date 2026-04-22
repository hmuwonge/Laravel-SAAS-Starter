<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Collection extends BaseModel
{
    use HasUuids;

    protected $table = 'collections';

    protected $fillable = [
        'workspace_id', 'name', 'description', 'created_by',
    ];

    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function files(): HasMany { return $this->hasMany(CollectionFile::class); }
    public function createdBy(): BelongsTo { return $this->belongsTo(User::class, 'created_by'); }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Recipe extends BaseModel
{
    use HasUuids, \App\Traits\;

    protected $table = 'recipes';

    protected $fillable = [
        'workspace_id',
        'name',
        'description',
        'prep_time_minutes',
        'active',
    ];

    protected $casts = [
        'prep_time_minutes' => 'integer',
        'active' => 'boolean',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function ingredients(): HasMany
    {
        return $this->hasMany(RecipeIngredient::class);
    }
}

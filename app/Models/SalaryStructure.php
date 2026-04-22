<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;

class SalaryStructure extends BaseModel
{
    use HasUuids;
    
    protected $fillable = [
        'workspace_id', 
        'name', 
        'description',
        'is_active'
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function components()
    {
        return $this->hasMany(SalaryStructureComponent::class, 'structure_id');
    }
}

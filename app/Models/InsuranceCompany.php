<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class InsuranceCompany extends BaseModel
{
    use HasUuids;
    protected $table = 'insurance_companies';
    protected $fillable = ['workspace_id', 'name', 'code', 'address', 'phone', 'email', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function assessors(): HasMany { return $this->hasMany(InsuranceAssessor::class, 'company_id'); }
}

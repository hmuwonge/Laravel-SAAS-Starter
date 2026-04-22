<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class InsuranceAssessor extends BaseModel
{
    use HasUuids;
    protected $table = 'insurance_assessors';
    protected $fillable = ['workspace_id', 'company_id', 'name', 'code', 'phone', 'email', 'is_active'];
    protected $casts = ['is_active' => 'boolean'];
    public function workspace(): BelongsTo { return $this->belongsTo(Workspace::class); }
    public function company(): BelongsTo { return $this->belongsTo(InsuranceCompany::class, 'company_id'); }
}

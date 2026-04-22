<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class ShiftSchedule extends Model
{
    use HasFactory;

    protected $keyType = 'string';
    public $incrementing = false;

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($model) {
            if (empty($model->{$model->getKeyName()})) {
                $model->{$model->getKeyName()} = Str::uuid();
            }
        });
    }

    protected $fillable = [
        'workspace_id',
        'name',
        'start_time',
        'end_time',
        'break_duration_minutes',
        'grace_period_minutes',
        'is_active',
        'applicable_days',
        'description',
    ];

    protected $casts = [
        'start_time' => 'datetime:H:i',
        'end_time' => 'datetime:H:i',
        'break_duration_minutes' => 'integer',
        'grace_period_minutes' => 'integer',
        'is_active' => 'boolean',
        'applicable_days' => 'array',
    ];

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function employees(): HasMany
    {
        return $this->hasMany(EmployeeProfile::class, 'shift_schedule_id');
    }

    public function scopeForWorkspace($query, $workspaceId)
    {
        return $query->where('workspace_id', $workspaceId);
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function isApplicableOnDay(int $dayNumber): bool
    {
        if (empty($this->applicable_days)) {
            return true; // If no days specified, applicable every day
        }

        return in_array($dayNumber, $this->applicable_days);
    }

    public function getDayNameAttribute(): string
    {
        $days = [
            1 => 'Monday',
            2 => 'Tuesday',
            3 => 'Wednesday',
            4 => 'Thursday',
            5 => 'Friday',
            6 => 'Saturday',
            7 => 'Sunday',
        ];

        if (empty($this->applicable_days)) {
            return 'All Days';
        }

        return collect($this->applicable_days)
            ->map(fn($day) => $days[$day] ?? '')
            ->filter()
            ->join(', ');
    }
}

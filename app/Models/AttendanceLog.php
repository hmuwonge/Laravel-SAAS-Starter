<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class AttendanceLog extends Model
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
        'employee_id',
        'attendance_date',
        'clock_in_time',
        'clock_out_time',
        'break_start',
        'break_end',
        'status',
        'late_minutes',
        'overtime_minutes',
        'total_hours',
        'clock_in_latitude',
        'clock_in_longitude',
        'clock_out_latitude',
        'clock_out_longitude',
        'clock_in_ip',
        'clock_out_ip',
        'notes',
        'created_by',
    ];

    protected $casts = [
        'attendance_date' => 'date',
        'clock_in_time' => 'datetime:H:i',
        'clock_out_time' => 'datetime:H:i',
        'break_start' => 'datetime:H:i',
        'break_end' => 'datetime:H:i',
        'clock_in_latitude' => 'decimal:8',
        'clock_in_longitude' => 'decimal:8',
        'clock_out_latitude' => 'decimal:8',
        'clock_out_longitude' => 'decimal:8',
        'late_minutes' => 'integer',
        'overtime_minutes' => 'integer',
        'total_hours' => 'decimal:2',
        'is_active' => 'boolean',
    ];

    public function employee(): BelongsTo
    {
        return $this->belongsTo(EmployeeProfile::class, 'employee_id');
    }

    public function workspace(): BelongsTo
    {
        return $this->belongsTo(Workspace::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function scopeForWorkspace($query, $workspaceId)
    {
        return $query->where('workspace_id', $workspaceId);
    }

    public function scopeForDate($query, $date)
    {
        return $query->where('attendance_date', $date);
    }

    public function scopeForEmployee($query, $employeeId)
    {
        return $query->where('employee_id', $employeeId);
    }

    public function isPresent(): bool
    {
        return in_array($this->status, ['present', 'late', 'half_day']);
    }

    public function isLate(): bool
    {
        return $this->status === 'late' || $this->late_minutes > 0;
    }

    public function calculateTotalHours(): ?float
    {
        if (!$this->clock_in_time || !$this->clock_out_time) {
            return null;
        }

        $clockIn = \Carbon\Carbon::parse($this->clock_in_time);
        $clockOut = \Carbon\Carbon::parse($this->clock_out_time);
        
        $totalMinutes = $clockIn->diffInMinutes($clockOut);
        
        // Subtract break time if recorded
        if ($this->break_start && $this->break_end) {
            $breakStart = \Carbon\Carbon::parse($this->break_start);
            $breakEnd = \Carbon\Carbon::parse($this->break_end);
            $totalMinutes -= $breakStart->diffInMinutes($breakEnd);
        }

        return round($totalMinutes / 60, 2);
    }
}

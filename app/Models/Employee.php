<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
    use HasFactory;

    // -------------------------------------------------------------------------
    // Relationships
    // -------------------------------------------------------------------------

    public function employee_status(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(EmployeeStatus::class, 'employee_status_id', 'id');
    }

    public function profession(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Profession::class, 'profession_id', 'id');
    }

    public function department(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(Department::class, 'department_id', 'id');
    }

    public function employee_file(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(EmployeeFile::class, 'employee_id', 'id');
    }

    public function user(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id', 'id');
    }

    public function actingEmployee(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(self::class, 'acting', 'id');
    }

    // -------------------------------------------------------------------------
    // Query Scopes
    // -------------------------------------------------------------------------

    /**
     * Исключить технические должности (profession_id 13 и 19).
     */
    public function scopeExcludeTechnical(Builder $query): Builder
    {
        return $query->whereNotIn('profession_id', [13, 19]);
    }

    /**
     * Только сотрудники с заполненной датой рождения.
     */
    public function scopeWithBirthdate(Builder $query): Builder
    {
        return $query->whereNotNull('birthdate')->where('birthdate', '!=', 0);
    }

    /**
     * Фильтр по отделу.
     */
    public function scopeInDepartment(Builder $query, int $departmentId): Builder
    {
        return $query->where('department_id', $departmentId);
    }

    /**
     * Фильтр по должности.
     */
    public function scopeInProfession(Builder $query, int $professionId): Builder
    {
        return $query->where('profession_id', $professionId);
    }

    /**
     * Фильтр по статусу.
     */
    public function scopeWithStatus(Builder $query, int $statusId): Builder
    {
        return $query->where('employee_status_id', $statusId);
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Agenda extends Model
{
    use HasFactory;

    protected $fillable = [
        'date',
        'employee_id'
    ];

    public function employee(): \Illuminate\Database\Eloquent\Relations\belongsTo
    {
        return $this->belongsTo(Employee::class, 'employee_id', 'id');
    }

    public function description(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(AgendaDescription::class, 'agenda_id', 'id');
    }

    public function protocol(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(AgendaProtocolData::class, 'date', 'date');
    }


}

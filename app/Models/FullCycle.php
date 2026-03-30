<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FullCycle extends Model
{
    use HasFactory;

    protected $fillable = [
        'generation_dt',
        'company_name',
        'waste_type',
        'report_id',
        'report_range',
        'poz_id',
        'poz_dt',
        'weight',
        'full_cycle_import_id'
    ];

    public function generated(): \Illuminate\Database\Eloquent\Relations\belongsTo
    {
        return $this->belongsTo(FullCycleGenerate::class, 'license_id', 'generated_id');
    }


}

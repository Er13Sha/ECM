<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class KnowledgeFile extends Model
{
    use HasFactory;

    protected $table = 'knowledge_files';

    protected $fillable = [
        'name',
        'agency',
        'file',
        'knowledge_id',
        'department_id',
        'employee_id',
        'date_start',
        'date_approve'
    ];

    public function employee(): \Illuminate\Database\Eloquent\Relations\belongsTo
    {
        return $this->belongsTo(Employee::class, 'employee_id', 'id');
    }

    public function department(): \Illuminate\Database\Eloquent\Relations\belongsTo
    {
        return $this->belongsTo(Department::class, 'department_id', 'id');
    }

    public function dynamic_file(): \Illuminate\Database\Eloquent\Relations\hasOne
    {
        return $this->hasOne(KnowledgeDynamicFile::class, 'knowledge_file_id', 'id')->latestOfMany();
    }

    public function knowledge(): \Illuminate\Database\Eloquent\Relations\belongsTo
    {
        return $this->belongsTo(Knowledge::class, 'knowledge_id', 'id');
    }
}

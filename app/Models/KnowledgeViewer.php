<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class KnowledgeViewer extends Model
{
    use HasFactory;

    protected $table = 'knowledge_viewers';

    protected $fillable = [
        'knowledge_id',
        'employee_id'
    ];

    public function employee(): \Illuminate\Database\Eloquent\Relations\belongsTo
    {
        return $this->belongsTo(Employee::class, 'employee_id', 'id');
    }

}

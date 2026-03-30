<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int|mixed $file_type_id
 * @property mixed $name
 * @property mixed $id
 */
class Knowledge extends Model
{
    use HasFactory;

    protected $table = 'knowledges';

    protected $fillable = [
        'name',
        'file_type_id',
    ];

    public function type(): \Illuminate\Database\Eloquent\Relations\belongsTo
    {
        return $this->belongsTo(DocsType::class, 'file_type_id', 'id');
    }

    public function file(): \Illuminate\Database\Eloquent\Relations\hasMany
    {
        return $this->hasMany(KnowledgeFile::class, 'knowledge_id', 'id')->orderBy('created_at', 'desc')->limit(1);
    }

    public function viewer(): \Illuminate\Database\Eloquent\Relations\hasMany
    {
        return $this->hasMany(KnowledgeViewer::class, 'knowledge_id', 'id');
    }

}

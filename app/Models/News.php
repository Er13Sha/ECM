<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class News extends Model
{
    use HasFactory;

    public function file(): \Illuminate\Database\Eloquent\Relations\hasMany
    {
        return $this->hasMany(NewsFile::class, 'news_id', 'id');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AgendaDescription extends Model
{
    use HasFactory;

    protected $fillable = [
        'date',
        'agenda_id',
        'category_id',
        'description',
    ];

}

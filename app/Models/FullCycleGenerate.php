<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FullCycleGenerate extends Model
{
    use HasFactory;

   public function employee(): \Illuminate\Database\Eloquent\Relations\belongsTo
   {
      return $this->belongsTo(Employee::class, 'user_id', 'user_id');
   }
}

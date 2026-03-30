<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Notary extends Model
{
    use HasFactory;

   protected $fillable = [
      'title',
      'license_id',
      'license_dt',
      'address',
      'phone',
      'region',
      'notary_import_id'
   ];

   public function generated(): \Illuminate\Database\Eloquent\Relations\belongsTo
   {
      return $this->belongsTo(NotaryGenerate::class, 'license_id', 'generated_id');
   }



}

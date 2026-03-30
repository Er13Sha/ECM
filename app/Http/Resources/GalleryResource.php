<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class GalleryResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        $file = '';
        if (Storage::exists('public/uploads/' . $this->file)) {
            $file = config('app.url') . '/storage/uploads/' . $this->file;
        }
        return [
            'id' => $this->id,
            'file' => $file,
            'gallery_catalog_id' => $this->gallery_catalog_id,
            'date' => $this->date
        ];
    }
}

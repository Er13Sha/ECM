<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class FeedResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'category' => $this->feed_category,
            'employee' => new EmployeeResource($this->feed_employee),
            'text' => $this->text,
            'title' => ($this->title) ? $this->title : '',
            'date' => $this->created_at,
            'publish' => ($this->publish === 1),
            'chat' => ($this->chat === 1),
            'imageFull' => ($this->imageFull === 1),
            'imageBack' => ($this->imageBack === 1),
            'imagePortrait' => ($this->imagePortrait === 1),
            'image' => $this->resolved_image ?? $this->image ?? '',
            'files' => FeedFileResource::collection($this->files),
        ];

    }
}

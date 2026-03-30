<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class KnowledgeViewerResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        if($this->employee) {
            return [
                'id' => $this->id,
                'knowledge_id' => $this->knowledge_id,
                'employee' => new EmployeeSimpleResource($this->employee),
            ];
        }
    }
}

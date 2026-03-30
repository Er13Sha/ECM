<?php

namespace App\Http\Resources;

use App\Models\ApplicationComment;
use Illuminate\Http\Resources\Json\JsonResource;

class ApplicationResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        //return parent::toArray($request);
        return [
            'id' => $this->id,
            'text' => $this->text,
            'category' => $this->application_category,
            'employee' => new EmployeeSimpleResource($this->application_employee),
            'executor' => ($this->executor) ? new EmployeeSimpleResource($this->executor) : '',
            'files' => ApplicationFileResource::collection($this->application_file),
            'date' => $this->created_at,
            'status' =>  $this->status,
            'priority' =>  $this->priority,
            'comments' =>  ApplicationCommentResource::collection($this->comments),
        ];
    }
}

<?php

namespace App\Http\Resources;

use App\Models\Employee;
use Illuminate\Http\Resources\Json\JsonResource;

class ProjectChatResource extends JsonResource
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
            'message' => $this->message,
            'files' => $this->files,
            'employee' => new EmployeeResource($this->employee),
            'employee_id' => $this->employee_id,
            'parent_id' => $this->parent_id,
            'created_at' => $this->created_at
        ];
    }
}

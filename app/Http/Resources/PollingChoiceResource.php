<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class PollingChoiceResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param \Illuminate\Http\Request $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        return [
            'employee_id' => $this->employee_id,
            'polling_id' => $this->polling_id,
            'selected' => $this->select,
            'department_id' => $this->employee ? $this->employee->department_id : null,
            'employee' => $this->employee ? new EmployeeSimpleResource($this->employee) : null,
            'data' => $this->data,
            'created_at' => $this->created_at
        ];
    }
}

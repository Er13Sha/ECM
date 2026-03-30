<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class ProjectResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        $employees = collect($this->employees)
            ->pluck('employee')
            ->filter()
            ->sortBy('lastname')
            ->values();
        $employee_ids = $employees->pluck('id')->all();
        $files = [];

        foreach ($this->files as $item){
            $files[] = [
                'name' => $item->name,
                'file' => config('app.url') . '/storage/uploads/' . $item->file,
                'date' => $item->created_at
            ];
        }
        return [
            'id' => $this->id,
            'parent_id' => $this->parent_id,
            'name' => $this->name,
            'description' => $this->description,
            'status' => $this->status,
            'employee' => $this->employee,
            'employee_id' => $this->employee_id,
            'employee_ids' => $employee_ids,
            'employees' => EmployeeSimpleResource::collection($employees),
            'files' => $files,
        ];
    }
}

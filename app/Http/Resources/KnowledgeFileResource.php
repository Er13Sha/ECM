<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use DateTime;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @property mixed $name
 */
class KnowledgeFileResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        $dynamic_file = $this->dynamic_file ? '/storage/uploads/' . $this->dynamic_file->file : null;
        $knowledge = $this->knowledge;

        return [
            'id' => $this->id,
            'name' => ($this->name) ? $this->name : ($knowledge ? $knowledge->name : null),
            'date' => $this->created_at,
            'agency' => $this->agency,
            'date_start' =>  (new DateTime())->setTimestamp($this->date_start)->format('Y-m-d'),
            'created_at' => Carbon::parse($this->created_at)->format('Y-m-d H:i'),
            'date_approve' => (new DateTime())->setTimestamp($this->date_approve)->format('Y-m-d'),
            'knowledge_id' => $this->knowledge_id,
            'file' => ($this->file) ? '/storage/uploads/' . $this->file : '',
            'dynamic_file' => $dynamic_file,
            'employee' => $this->employee ? new EmployeeSimpleResource($this->employee) : null,
            'department' => ($this->department) ? [
                'id' => $this->department->id,
                'name' => $this->department->name
            ] : '',
        ];
    }
}

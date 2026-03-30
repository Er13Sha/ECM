<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class AgendaProtocolResource extends JsonResource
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
            'date' => $this->date,
            'file' => ($this->file) ? config('app.url') .'/storage/uploads/' . $this->file : '',
            'protocol_file' => ($this->protocol_file) ? config('app.url') . '/storage/uploads/' . $this->protocol_file : '',
            'present_employee_ids' => $this->present_employee_ids,
            'absent_employee_ids' => $this->absent_employee_ids,
            'manager' => $this->manager
        ];
    }
}

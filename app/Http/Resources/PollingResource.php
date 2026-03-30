<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class PollingResource extends JsonResource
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
            'title' => $this->title,
            'description' => $this->description,
            'status' => $this->status,
            'id' => $this->id,
            'data' => $this->data,
            'theme' => $this->theme,
            'options' => $this->options,
            'selected' => (bool) $this->selected,
            'randomize' => $this->randomize,
            'choices' => $this->choices,
            'employee_id' => $this->current_employee_id,
            'type' => $this->type,
            'quantity' => $this->quantity,
            'result' => PollingChoiceResource::collection($this->result_choices ?? collect()),
            'department_id' => $this->department_id
        ];
    }
}

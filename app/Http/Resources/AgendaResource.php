<?php

namespace App\Http\Resources;

use App\Models\AgendaProtocolData;
use Illuminate\Http\Resources\Json\JsonResource;

class AgendaResource extends JsonResource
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
            'protocol' => ($this->protocol) ? new AgendaProtocolResource($this->protocol) :'',
            'date' => $this->date,
            'employee' => $this->employee,
            'description' => $this->description
        ];
    }
}

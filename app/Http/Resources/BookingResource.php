<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Resources\Json\JsonResource;

class BookingResource extends JsonResource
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
            'employee' => new EmployeeResource($this->employee),
            'department' => $this->department,
            'time_start' => date('H:i', $this->time_start),
            'time_end' =>  date('H:i', $this->time_end),
            'room' => $this->room,
        ];
    }
}

<?php

namespace App\Http\Resources;

use App\Services\Employee\EmployeePhotoService;
use Illuminate\Http\Resources\Json\JsonResource;

class EmployeeAgendaResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        $photo = app(EmployeePhotoService::class)->absoluteUrl($this->photo);

        $middlename  = ($this->middlename) ? $this->middlename : '';
        $shortname = $this->lastname . ' ' . mb_substr($this->firstname, 0, 1) . '.';
        if($middlename){
            $shortname .= mb_substr($this->middlename, 0, 1).'.';
        }

        return [
            'id' => $this->id,
            'photo' => $photo,
            'fullname' => $this->lastname . ' ' . $this->firstname . ' ' . $middlename,
            'profession' => new ProfessionResource($this->profession),
            'department' => new DepartmentResource($this->department),
            'acting_employee' => $this->actingEmployee ? $this->actingEmployee->lastname . ' ' . $this->actingEmployee->firstname : '',
        ];
    }
}

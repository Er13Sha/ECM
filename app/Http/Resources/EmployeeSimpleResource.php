<?php

namespace App\Http\Resources;

use App\Models\Employee;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class EmployeeSimpleResource extends JsonResource
{

    public function toArray($request)
    {
        $photo = '/storage/uploads/employee/photo/avatar.jpg';
        if ($this->photo) {
            if (file_exists(public_path('storage/uploads/' . $this->photo))) {
                $photo = '/storage/uploads/' . $this->photo;
            }
        }

        $middlename  = ($this->middlename) ? $this->middlename : '';
        $shortname = $this->lastname . ' ' . mb_substr($this->firstname, 0, 1) . '.';
        if($middlename){
            $shortname .= mb_substr($this->middlename, 0, 1).'.';
        }

        return [
            'id' => $this->id,
            'photo' => $photo,
            'department_id' => $this->department_id,
            'profession' => $this->profession,
            'department' => new DepartmentResource($this->department),
            'fullname' => $this->lastname . ' ' . $this->firstname . ' ' . $middlename,
            'lastname' => $this->lastname,
            'firstname' => $this->firstname,
            'shortname' => $shortname,
            'acting' => $this->acting
        ];
    }
}

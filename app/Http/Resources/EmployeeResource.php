<?php

namespace App\Http\Resources;

use App\Services\Employee\EmployeePhotoService;
use Illuminate\Http\Resources\Json\JsonResource;

class EmployeeResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param \Illuminate\Http\Request $request
     * @return array|\Illuminate\Contracts\Support\Arrayable|\JsonSerializable
     */
    public function toArray($request)
    {
        $photoService = app(EmployeePhotoService::class);
        $photo = $photoService->publicPath($this->photo);
        $photo_base64 = $photoService->base64($this->photo);

        $middlename  = ($this->middlename) ? $this->middlename : '';
        $shortname = $this->lastname . ' ' . mb_substr($this->firstname, 0, 1) . '.';
        if($middlename){
            $shortname .= mb_substr($this->middlename, 0, 1).'.';
        }
        $employee = $this->actingEmployee;

        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            'text' => $this->text,
            'photo' => $photo,
            'email' => $this->email,
            'phone' => $this->phone,
            'tel' => $this->phone,
            'extension' => $this->extension,
            'birthdate' => $this->birthdate,
            'cabinet' => $this->cabinet,
            'shortname' => $shortname,
            'fullname' => $this->lastname . ' ' . $this->firstname . ' ' . $middlename,
            'lastname' => $this->lastname,
            'firstname' => $this->firstname,
            'middlename' => $middlename,
            'employee_status_id' => $this->employee_status_id,
            'status' => $this->employee_status,
            'files' => $this->employee_file,
            'profession' => new ProfessionResource($this->profession),
            'department' => $this->department,
            'date' => $this->created_at,
            'user' => new UserResource($this->user),
            'acting' => $this->acting,
            'acting_employee' => $employee ? $employee->lastname . ' ' . $employee->firstname : '',
            'photo_base64' => $photo_base64
        ];
    }
}

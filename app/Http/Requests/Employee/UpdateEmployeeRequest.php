<?php

namespace App\Http\Requests\Employee;

use Illuminate\Foundation\Http\FormRequest;

class UpdateEmployeeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'firstname'      => 'nullable|string',
            'lastname'       => 'nullable|string',
            'middlename'     => 'nullable|string',
            'text'           => 'nullable|string',
            'status_id'      => 'nullable|integer',
            'profession_id'  => 'nullable|integer',
            'department_id'  => 'nullable|integer',
            'birthdate'      => 'nullable',
            'email'          => 'nullable|email',
            'email_password' => 'nullable|string',
        ];
    }
}

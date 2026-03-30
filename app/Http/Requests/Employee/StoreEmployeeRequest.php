<?php

namespace App\Http\Requests\Employee;

use Illuminate\Foundation\Http\FormRequest;

class StoreEmployeeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'lastname'   => 'required|string',
            'firstname'  => 'required|string',
            'profession' => 'required|integer',
            'department' => 'required|integer',
            'login'      => 'required|string',
            'password'   => 'required|string',
        ];
    }

    public function messages(): array
    {
        return [
            'required' => 'Поле :attribute не может быть пустым.',
        ];
    }
}

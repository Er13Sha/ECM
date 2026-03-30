<?php

namespace App\Http\Requests\DocsContract;

use Illuminate\Foundation\Http\FormRequest;

class StoreDocsContractRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name'          => 'required|max:255',
            'agent_id'      => 'required|max:255',
            'amount'        => 'required|numeric',
            'date_start'    => 'required',
            'date_end'      => 'required',
            'department_id' => 'required|integer',
            'file'          => 'nullable|file',
        ];
    }
}

<?php

namespace App\Http\Requests\Feed;

use Illuminate\Foundation\Http\FormRequest;

class UpdateFeedRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'publish'     => 'required',
            'text'        => 'required|string',
            'category_id' => 'required',
            'image'       => 'nullable|file|image',
            'files'       => 'nullable|array',
            'files.*'     => 'nullable|file',
        ];
    }

    public function messages(): array
    {
        return [
            'required' => 'Поле :attribute не может быть пустым.',
        ];
    }
}

<?php

namespace App\Http\Requests\Shows;

use Illuminate\Foundation\Http\FormRequest;

class UpdateShowRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'venue' => ['sometimes', 'required', 'string', 'max:255'],
            'show_time' => ['sometimes', 'required', 'date'],
            'max_seats' => ['sometimes', 'required', 'integer', 'min:1'],
        ];
    }
}

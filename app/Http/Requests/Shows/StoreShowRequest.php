<?php

namespace App\Http\Requests\Shows;

use Illuminate\Foundation\Http\FormRequest;

class StoreShowRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'venue' => ['required', 'string', 'max:255'],
            'show_time' => ['required', 'date'],
            'max_seats' => ['required', 'integer', 'min:1'],
        ];
    }
}

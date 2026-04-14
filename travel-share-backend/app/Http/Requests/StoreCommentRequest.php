<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCommentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'travel_post_id' => ['required', 'exists:travel_posts,id'],
            'comment' => ['required', 'string', 'min:2', 'max:1000'],
        ];
    }
}

<?php

namespace App\Http\Requests;

use App\Models\Extra;
use App\Models\Topic;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreBookingRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['required', 'string', 'max:20'],
            'university' => ['required', 'string', 'max:255'],
            'major' => ['required', 'string', 'max:255'],
            'service_type_id' => ['required', 'exists:service_types,id'],
            'topic_id' => ['required', 'exists:topics,id'],
            'custom_topic' => [
                Rule::requiredIf(function () {
                    $topic = Topic::find($this->topic_id);

                    return $topic && $topic->slug === 'additional';
                }),
                'nullable',
                'string',
                'max:255',
            ],
            'extras' => ['nullable', 'array'],
            'extras.*' => ['exists:extras,slug'],
            'total_price' => ['required', 'integer', 'min:0'],
            'notes' => ['nullable', 'string'],
        ];
    }

    /**
     * Configure the validator instance.
     *
     * @param  \Illuminate\Validation\Validator  $validator
     * @return void
     */
    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            $selectedExtras = $this->input('extras', []);
            $topicId = $this->input('topic_id');

            if (empty($selectedExtras) || ! $topicId) {
                return;
            }

            $topic = Topic::find($topicId);
            if (! $topic) {
                return;
            }

            $extras = Extra::whereIn('slug', $selectedExtras)->get();

            foreach ($extras as $extra) {
                if ($extra->allowed_topics && ! in_array($topic->slug, $extra->allowed_topics)) {
                    $validator->errors()->add(
                        'extras',
                        "The {$extra->name} is only available for: ".implode(', ', $extra->allowed_topics)
                    );
                }
            }
        });
    }
}

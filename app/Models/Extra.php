<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Extra extends Model
{
    /** @use HasFactory<\Database\Factories\ExtraFactory> */
    use HasFactory;

    protected $fillable = [
        'slug',
        'name',
        'price',
        'description',
        'allowed_topics',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'integer',
            'allowed_topics' => 'array',
            'is_active' => 'boolean',
        ];
    }
}

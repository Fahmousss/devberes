<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class ServiceTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $types = [
            [
                'slug' => 'thesis',
                'name' => 'Thesis Support',
                'price' => 5000000,
                'description' => 'Full guidance from proposal to defense',
            ],
            [
                'slug' => 'journal',
                'name' => 'Journal Publication',
                'price' => 3500000,
                'description' => 'Assistance for national & international journals',
            ],
            [
                'slug' => 'homework',
                'name' => 'Homework & Assignment',
                'price' => 500000,
                'description' => 'Quick help for school/uni tasks',
            ],
        ];

        foreach ($types as $type) {
            \App\Models\ServiceType::create($type);
        }
    }
}

<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class ExtraSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $extras = [
            [
                'slug' => 'revision',
                'name' => 'Extended Revision',
                'price' => 500000,
                'description' => 'Unlimited minor revisions for 1 month',
            ],
            [
                'slug' => 'priority',
                'name' => 'Priority Support',
                'price' => 1000000,
                'description' => 'Fast response & weekend support',
            ],
            [
                'slug' => 'deployment',
                'name' => 'Deployment Service',
                'price' => 1500000,
                'description' => 'Deploy to VPS/Play Store/Hosting',
                'allowed_topics' => ['webdev', 'android'],
            ],
        ];

        foreach ($extras as $extra) {
            \App\Models\Extra::create($extra);
        }
    }
}

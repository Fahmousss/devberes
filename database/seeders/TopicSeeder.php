<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class TopicSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $topics = [
            [
                'slug' => 'webdev',
                'name' => 'Web Development',
                'price' => 0,
                'description' => 'React, Next.js, Vue, Node.js',
            ],
            [
                'slug' => 'android',
                'name' => 'Android Development',
                'price' => 1000000,
                'description' => 'Kotlin, Flutter, React Native',
            ],
            [
                'slug' => 'ml',
                'name' => 'Machine Learning',
                'price' => 2500000,
                'description' => 'Python, TensorFlow, PyTorch',
            ],
            [
                'slug' => 'additional',
                'name' => 'Additional / Other',
                'price' => 0,
                'description' => 'General programming or other topics',
            ],
        ];

        foreach ($topics as $topic) {
            \App\Models\Topic::create($topic);
        }
    }
}

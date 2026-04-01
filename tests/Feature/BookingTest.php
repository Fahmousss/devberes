<?php

use App\Mail\BookingConfirmationMail;
use App\Models\ServiceType;
use App\Models\Topic;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;

uses(RefreshDatabase::class);

test('booking page is accessible', function () {
    $this->seed();
    $response = $this->get('/booking');

    $response->assertStatus(200);
});

test('user can submit a booking', function () {
    $this->seed();
    Mail::fake();

    $serviceType = ServiceType::where('slug', 'thesis')->first();
    $topic = Topic::where('slug', 'ml')->first();

    $data = [
        'full_name' => 'John Doe',
        'email' => 'john@example.com',
        'phone' => '08123456789',
        'university' => 'Stanford University',
        'major' => 'Computer Science',
        'service_type_id' => $serviceType->id,
        'topic_id' => $topic->id,
        'custom_topic' => null,
        'extras' => ['priority', 'deployment'], // ml allows deployment? Wait, ML seeder doesn't have allowed_topics but deployment seeder has ['webdev', 'android']
        'total_price' => 8500000,
        'notes' => 'I need it fast.',
    ];

    // ML topic doesn't allow deployment. Let's use webdev for successful test or ml without deployment.
    $data['topic_id'] = Topic::where('slug', 'webdev')->first()->id;

    $response = $this->post('/booking', $data);

    $response->assertRedirect(route('home'));
    $this->assertDatabaseHas('bookings', [
        'email' => 'john@example.com',
        'service_type_id' => $data['service_type_id'],
    ]);

    Mail::assertSent(BookingConfirmationMail::class, function ($mail) use ($data) {
        return $mail->hasTo($data['email']);
    });
});

test('booking validation fails with missing data', function () {
    $response = $this->post('/booking', []);

    $response->assertSessionHasErrors([
        'full_name', 'email', 'phone', 'university', 'major', 'service_type_id', 'topic_id', 'total_price',
    ]);
});

test('booking validation fails if extra is not allowed for topic', function () {
    $this->seed();

    $serviceType = ServiceType::first();
    $mlTopic = Topic::where('slug', 'ml')->first();

    $data = [
        'full_name' => 'John Doe',
        'email' => 'john@example.com',
        'phone' => '08123456789',
        'university' => 'Stanford University',
        'major' => 'Computer Science',
        'service_type_id' => $serviceType->id,
        'topic_id' => $mlTopic->id,
        'extras' => ['deployment'], // Deployment is only for webdev/android
        'total_price' => 5000000,
    ];

    $response = $this->post('/booking', $data);

    $response->assertSessionHasErrors(['extras']);
});

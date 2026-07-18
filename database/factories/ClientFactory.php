<?php

namespace Database\Factories;

use App\Enums\ClientStatus;
use App\Models\Client;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Client> */
class ClientFactory extends Factory
{
    protected $model = Client::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'company' => fake()->company(),
            'contact_name' => fake()->name(),
            'email' => fake()->unique()->companyEmail(),
            'status' => fake()->randomElement(ClientStatus::cases()),
            'value' => fake()->randomFloat(2, 500, 50000),
            'last_contact_at' => fake()->optional()->dateTimeBetween('-60 days', 'now'),
            'notes' => fake()->optional()->sentence(),
        ];
    }
}

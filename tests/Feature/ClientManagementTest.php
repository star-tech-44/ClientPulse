<?php

namespace Tests\Feature;

use App\Enums\ClientStatus;
use App\Models\Client;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ClientManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_create_a_client(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post(route('clients.store'), [
            'company' => 'Northstar Labs',
            'contact_name' => 'Avery Stone',
            'email' => 'avery@northstar.test',
            'status' => ClientStatus::Lead->value,
            'value' => 12500,
            'last_contact_at' => '2026-07-18',
            'notes' => 'Interested in the annual plan.',
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('clients', [
            'user_id' => $user->id,
            'company' => 'Northstar Labs',
            'status' => ClientStatus::Lead->value,
        ]);
    }

    public function test_dashboard_only_lists_the_authenticated_users_clients(): void
    {
        $user = User::factory()->create();
        Client::factory()->for($user)->create(['company' => 'Visible Client']);
        Client::factory()->create(['company' => 'Private Client']);

        $this->actingAs($user)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dashboard')
                ->has('clients.data', 1)
                ->where('clients.data.0.company', 'Visible Client'));
    }

    public function test_user_cannot_update_another_users_client(): void
    {
        $user = User::factory()->create();
        $client = Client::factory()->create();

        $this->actingAs($user)
            ->put(route('clients.update', $client), [
                'company' => 'Changed',
                'contact_name' => $client->contact_name,
                'email' => $client->email,
                'status' => ClientStatus::Won->value,
                'value' => $client->value,
            ])
            ->assertNotFound();
    }
}

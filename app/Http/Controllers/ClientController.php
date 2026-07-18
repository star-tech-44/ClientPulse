<?php

namespace App\Http\Controllers;

use App\Enums\ClientStatus;
use App\Http\Requests\ClientRequest;
use App\Models\Client;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ClientController extends Controller
{
    public function index(Request $request): Response
    {
        $baseQuery = $request->user()->clients();
        $query = clone $baseQuery;

        $query
            ->when($request->string('search')->toString(), function ($query, string $search) {
                $query->where(function ($query) use ($search) {
                    $query
                        ->where('company', 'like', "%{$search}%")
                        ->orWhere('contact_name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->when(
                $request->string('status')->toString(),
                fn ($query, string $status) => $query->where('status', $status),
            );

        $statusCounts = (clone $baseQuery)
            ->selectRaw('status, count(*) as aggregate')
            ->groupBy('status')
            ->pluck('aggregate', 'status');

        return Inertia::render('dashboard', [
            'clients' => $query
                ->latest('updated_at')
                ->paginate(10)
                ->withQueryString(),
            'filters' => $request->only(['search', 'status']),
            'stats' => [
                'total' => (clone $baseQuery)->count(),
                'active' => (int) ($statusCounts[ClientStatus::Active->value] ?? 0),
                'atRisk' => (int) ($statusCounts[ClientStatus::AtRisk->value] ?? 0),
                'pipelineValue' => (float) (clone $baseQuery)
                    ->whereIn('status', [
                        ClientStatus::Lead->value,
                        ClientStatus::Active->value,
                    ])
                    ->sum('value'),
            ],
        ]);
    }

    public function store(ClientRequest $request): RedirectResponse
    {
        $request->user()->clients()->create($request->validated());

        return back()->with('success', 'Client added to your pipeline.');
    }

    public function update(ClientRequest $request, Client $client): RedirectResponse
    {
        $this->ensureOwnership($request, $client);
        $client->update($request->validated());

        return back()->with('success', 'Client updated.');
    }

    public function destroy(Request $request, Client $client): RedirectResponse
    {
        $this->ensureOwnership($request, $client);
        $client->delete();

        return back()->with('success', 'Client removed.');
    }

    private function ensureOwnership(Request $request, Client $client): void
    {
        abort_unless($client->user_id === $request->user()->id, 404);
    }
}

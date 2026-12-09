<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Traits\ClearsPortfolioCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    use ClearsPortfolioCache;

    public function index(): Response
    {
        return $this->indexResponse();
    }

    public function create(): Response
    {
        return $this->indexResponse(showCreateForm: true);
    }

    private function indexResponse(bool $showCreateForm = false): Response
    {
        return Inertia::render('admin/services/index', [
            'services' => Service::ordered()->get(),
            'showCreateForm' => $showCreateForm,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'icon' => 'nullable|string|max:255',
            'is_visible' => 'boolean',
        ]);

        $validated['is_visible'] = $request->boolean('is_visible');
        Service::create($validated);

        $this->clearPortfolioCache();

        return redirect()->route('admin.services.index')
            ->with('success', 'Service created successfully.');
    }

    public function edit(Service $service): Response
    {
        return Inertia::render('admin/services/edit', [
            'service' => $service,
        ]);
    }

    public function update(Request $request, Service $service): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'icon' => 'nullable|string|max:255',
            'is_visible' => 'boolean',
        ]);

        $validated['is_visible'] = $request->boolean('is_visible');
        $service->update($validated);

        $this->clearPortfolioCache();

        return redirect()->route('admin.services.index')
            ->with('success', 'Service updated successfully.');
    }

    public function destroy(Service $service): RedirectResponse
    {
        $service->delete();

        $this->clearPortfolioCache();

        return redirect()->route('admin.services.index')
            ->with('success', 'Service deleted successfully.');
    }
}

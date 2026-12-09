<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SocialLink;
use App\Traits\ClearsPortfolioCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SocialLinkController extends Controller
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
        return Inertia::render('admin/social-links/index', [
            'socialLinks' => SocialLink::ordered()->get(),
            'showCreateForm' => $showCreateForm,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'platform' => 'required|string|max:255',
            'url' => 'required|url',
            'icon' => 'nullable|string|max:255',
            'is_visible' => 'boolean',
        ]);

        $validated['is_visible'] = $request->boolean('is_visible');
        SocialLink::create($validated);

        $this->clearPortfolioCache();

        return redirect()->route('admin.social-links.index')
            ->with('success', 'Social link created successfully.');
    }

    public function edit(SocialLink $socialLink): Response
    {
        return Inertia::render('admin/social-links/edit', [
            'socialLink' => $socialLink,
        ]);
    }

    public function update(Request $request, SocialLink $socialLink): RedirectResponse
    {
        $validated = $request->validate([
            'platform' => 'required|string|max:255',
            'url' => 'required|url',
            'icon' => 'nullable|string|max:255',
            'is_visible' => 'boolean',
        ]);

        $validated['is_visible'] = $request->boolean('is_visible');
        $socialLink->update($validated);

        $this->clearPortfolioCache();

        return redirect()->route('admin.social-links.index')
            ->with('success', 'Social link updated successfully.');
    }

    public function destroy(SocialLink $socialLink): RedirectResponse
    {
        $socialLink->delete();

        $this->clearPortfolioCache();

        return redirect()->route('admin.social-links.index')
            ->with('success', 'Social link deleted successfully.');
    }
}

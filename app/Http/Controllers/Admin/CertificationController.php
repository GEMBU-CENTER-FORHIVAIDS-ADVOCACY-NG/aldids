<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Certification;
use App\Traits\ClearsPortfolioCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CertificationController extends Controller
{
    use ClearsPortfolioCache;

    public function index(): Response
    {
        return Inertia::render('admin/certifications/index', [
            'certifications' => Certification::ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/certifications/create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate($this->rules());

        Certification::create($validated);

        $this->clearPortfolioCache();

        return redirect()->route('admin.certifications.index')
            ->with('success', 'Certification created successfully.');
    }

    public function edit(Certification $certification): Response
    {
        return Inertia::render('admin/certifications/edit', [
            'certification' => $certification,
        ]);
    }

    public function update(Request $request, Certification $certification): RedirectResponse
    {
        $validated = $request->validate($this->rules());

        $certification->update($validated);

        $this->clearPortfolioCache();

        return redirect()->route('admin.certifications.index')
            ->with('success', 'Certification updated successfully.');
    }

    public function destroy(Certification $certification): RedirectResponse
    {
        $certification->delete();

        $this->clearPortfolioCache();

        return redirect()->route('admin.certifications.index')
            ->with('success', 'Certification deleted successfully.');
    }

    /**
     * @return array<string, string>
     */
    private function rules(): array
    {
        return [
            'institution' => 'required|string|max:255',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'required|date',
            'end_date' => 'nullable|date|after:start_date',
            'credential_url' => 'nullable|url|max:255',
            'sort_order' => 'nullable|integer|min:0',
        ];
    }
}

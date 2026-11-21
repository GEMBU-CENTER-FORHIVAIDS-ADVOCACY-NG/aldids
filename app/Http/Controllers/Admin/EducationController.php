<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Education;
use App\Traits\ClearsPortfolioCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EducationController extends Controller
{
    use ClearsPortfolioCache;

    public function index(): Response
    {
        return Inertia::render('admin/educations/index', [
            'educations' => Education::ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/educations/create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate($this->rules());

        Education::create($validated);

        $this->clearPortfolioCache();

        return redirect()->route('admin.educations.index')
            ->with('success', 'Education created successfully.');
    }

    public function edit(Education $education): Response
    {
        return Inertia::render('admin/educations/edit', [
            'education' => $education,
        ]);
    }

    public function update(Request $request, Education $education): RedirectResponse
    {
        $validated = $request->validate($this->rules());

        $education->update($validated);

        $this->clearPortfolioCache();

        return redirect()->route('admin.educations.index')
            ->with('success', 'Education updated successfully.');
    }

    public function destroy(Education $education): RedirectResponse
    {
        $education->delete();

        $this->clearPortfolioCache();

        return redirect()->route('admin.educations.index')
            ->with('success', 'Education deleted successfully.');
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

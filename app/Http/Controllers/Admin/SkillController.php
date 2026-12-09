<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use App\Traits\ClearsPortfolioCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SkillController extends Controller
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
        return Inertia::render('admin/skills/index', [
            'skills' => Skill::ordered()
                ->get()
                ->map(fn ($skill) => [
                    'id' => $skill->id,
                    'name' => $skill->name,
                    'category' => $skill->category,
                    'icon' => $skill->icon,
                    'proficiency' => $skill->proficiency,
                    'is_visible' => $skill->is_visible,
                    'sort_order' => $skill->sort_order,
                ]),
            'showCreateForm' => $showCreateForm,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'icon' => 'nullable|string|max:255',
            'proficiency' => 'nullable|integer|min:0|max:100',
            'is_visible' => 'boolean',
        ]);

        $validated['is_visible'] = $request->boolean('is_visible');
        Skill::create($validated);

        $this->clearPortfolioCache();

        return redirect()->route('admin.skills.index')
            ->with('success', 'Skill created successfully.');
    }

    public function edit(Skill $skill): Response
    {
        return Inertia::render('admin/skills/edit', [
            'skill' => $skill,
        ]);
    }

    public function update(Request $request, Skill $skill): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'icon' => 'nullable|string|max:255',
            'proficiency' => 'nullable|integer|min:0|max:100',
            'is_visible' => 'boolean',
        ]);

        $validated['is_visible'] = $request->boolean('is_visible');
        $skill->update($validated);

        $this->clearPortfolioCache();

        return redirect()->route('admin.skills.index')
            ->with('success', 'Skill updated successfully.');
    }

    public function destroy(Skill $skill): RedirectResponse
    {
        if ($skill->projects()->count() > 0) {
            return back()->with('error', 'Cannot delete skill that is attached to projects.');
        }

        $skill->delete();

        $this->clearPortfolioCache();

        return redirect()->route('admin.skills.index')
            ->with('success', 'Skill deleted successfully.');
    }
}

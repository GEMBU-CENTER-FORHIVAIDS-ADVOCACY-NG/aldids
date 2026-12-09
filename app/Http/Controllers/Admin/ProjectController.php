<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Models\Skill;
use App\Traits\ClearsPortfolioCache;
use App\Traits\OptimizesImages;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    use ClearsPortfolioCache, OptimizesImages;

    public function index(): Response
    {
        return Inertia::render('admin/projects/index', [
            'projects' => Project::ordered()
                ->get()
                ->map(fn ($project) => [
                    'id' => $project->id,
                    'title' => $project->title,
                    'slug' => $project->slug,
                    'status' => $project->status,
                    'is_featured' => $project->is_featured,
                    'thumbnail' => $project->thumbnail,
                    'thumbnail_url' => $project->thumbnail_url,
                    'created_at' => $project->created_at->toISOString(),
                ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/projects/create', [
            'skills' => Skill::ordered()->get()->map(fn ($skill) => [
                'id' => $skill->id,
                'name' => $skill->name,
                'category' => $skill->category,
            ]),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'summary' => 'nullable|string|max:500',
            'description' => 'nullable|string',
            'live_url' => 'nullable|url',
            'repo_url' => 'nullable|url',
            'video_url' => 'nullable|url',
            'role' => 'nullable|string|max:255',
            'status' => 'required|in:draft,published',
            'is_featured' => 'boolean',
            'started_at' => 'nullable|date',
            'completed_at' => 'nullable|date|after_or_equal:started_at',
            'skill_ids' => 'nullable|array',
            'skill_ids.*' => 'exists:skills,id',
        ]);

        $validated['slug'] = Str::slug($validated['title']);
        $validated['is_featured'] = $request->boolean('is_featured');

        $project = Project::create($validated);

        if ($request->has('skill_ids')) {
            $project->skills()->attach($request->skill_ids);
        }

        $this->clearPortfolioCache();

        return redirect()->route('admin.projects.index')
            ->with('success', 'Project created successfully.');
    }

    public function edit(Project $project): Response
    {
        return Inertia::render('admin/projects/edit', [
            'project' => [
                'id' => $project->id,
                'title' => $project->title,
                'slug' => $project->slug,
                'summary' => $project->summary,
                'description' => $project->description,
                'thumbnail' => $project->thumbnail,
                'thumbnail_url' => $project->thumbnail_url,
                'live_url' => $project->live_url,
                'repo_url' => $project->repo_url,
                'video_url' => $project->video_url,
                'role' => $project->role,
                'status' => $project->status,
                'is_featured' => $project->is_featured,
                'started_at' => $project->started_at?->toISOString(),
                'completed_at' => $project->completed_at?->toISOString(),
                'images' => $project->images->map(fn ($image) => [
                    'id' => $image->id,
                    'path' => $image->path,
                    'caption' => $image->caption,
                    'sort_order' => $image->sort_order,
                ]),
                'skills' => $project->skills->map(fn ($skill) => [
                    'id' => $skill->id,
                    'name' => $skill->name,
                ]),
            ],
            'skills' => Skill::ordered()->get()->map(fn ($skill) => [
                'id' => $skill->id,
                'name' => $skill->name,
                'category' => $skill->category,
            ]),
        ]);
    }

    public function update(Request $request, Project $project): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'summary' => 'nullable|string|max:500',
            'description' => 'nullable|string',
            'live_url' => 'nullable|url',
            'repo_url' => 'nullable|url',
            'video_url' => 'nullable|url',
            'role' => 'nullable|string|max:255',
            'status' => 'required|in:draft,published',
            'is_featured' => 'boolean',
            'started_at' => 'nullable|date',
            'completed_at' => 'nullable|date|after_or_equal:started_at',
            'skill_ids' => 'nullable|array',
            'skill_ids.*' => 'exists:skills,id',
        ]);

        $newSlug = Str::slug($validated['title']);
        if ($newSlug !== $project->slug) {
            $validated['slug'] = $newSlug;
        }
        $validated['is_featured'] = $request->boolean('is_featured');
        $project->update($validated);

        if ($request->has('skill_ids')) {
            $project->skills()->sync($request->skill_ids);
        }

        $this->clearPortfolioCache();

        return redirect()->route('admin.projects.edit', $project)
            ->with('success', 'Project updated successfully.');
    }

    public function destroy(Project $project): RedirectResponse
    {
        // Delete associated images from storage
        foreach ($project->images as $image) {
            if ($image->path && Storage::disk('public')->exists($image->path)) {
                Storage::disk('public')->delete($image->path);
            }
        }

        if ($project->thumbnail && Storage::disk('public')->exists($project->thumbnail)) {
            Storage::disk('public')->delete($project->thumbnail);
        }

        $project->delete();

        $this->clearPortfolioCache();

        return redirect()->route('admin.projects.index')
            ->with('success', 'Project deleted successfully.');
    }

    public function storeImage(Request $request, Project $project): RedirectResponse
    {
        $validated = $request->validate([
            'image' => 'required|image|max:2048',
            'caption' => 'nullable|string|max:255',
        ]);

        $path = $this->storeOptimizedImage($request->file('image'), 'projects');

        $maxOrder = ProjectImage::where('project_id', $project->id)->max('sort_order') ?? 0;

        ProjectImage::create([
            'project_id' => $project->id,
            'path' => $path,
            'caption' => $validated['caption'] ?? null,
            'sort_order' => $maxOrder + 1,
        ]);

        return back()->with('success', 'Image uploaded successfully.');
    }

    public function destroyImage(ProjectImage $image): RedirectResponse
    {
        if ($image->path && Storage::disk('public')->exists($image->path)) {
            Storage::disk('public')->delete($image->path);
        }

        $image->delete();

        return back()->with('success', 'Image deleted successfully.');
    }
}

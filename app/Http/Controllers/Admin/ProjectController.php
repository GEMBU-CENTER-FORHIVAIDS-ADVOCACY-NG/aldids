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
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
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
        try {
            $validated = $request->validate([
                'title' => 'required|string|max:255',
                'summary' => 'nullable|string|max:500',
                'description' => 'nullable|string',
                'thumbnail' => 'nullable|image|max:2048',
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

            if ($request->hasFile('thumbnail')) {
                $thumbnailPath = $this->storeProjectImage($request->file('thumbnail'));

                if ($thumbnailPath === null) {
                    return back()->withInput()
                        ->with('error', 'The main image could not be saved. Please check the server storage permissions and try again.');
                }

                $validated['thumbnail'] = $thumbnailPath;
            } else {
                unset($validated['thumbnail']);
            }

            DB::transaction(function () use ($validated, $request): void {
                $project = Project::create($validated);

                if ($request->has('skill_ids')) {
                    $project->skills()->attach($request->skill_ids);
                }
            });
        } catch (ValidationException $e) {
            throw $e;
        } catch (\Throwable $e) {
            report($e);

            return back()->withInput()
                ->with('error', 'The project could not be created. Please try again — if it keeps failing, check storage/logs/laravel.log on the server.');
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
        try {
            $validated = $request->validate([
                'title' => 'required|string|max:255',
                'summary' => 'nullable|string|max:500',
                'description' => 'nullable|string',
                'thumbnail' => 'nullable|image|max:2048',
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

            $oldThumbnail = $project->thumbnail;
            $newThumbnailPath = null;
            if ($request->hasFile('thumbnail')) {
                // Store the replacement before touching the current one,
                // so a storage failure leaves the project unchanged.
                $newThumbnailPath = $this->storeProjectImage($request->file('thumbnail'));

                if ($newThumbnailPath === null) {
                    return back()->withInput()
                        ->with('error', 'The main image could not be saved. Please check the server storage permissions and try again.');
                }

                $validated['thumbnail'] = $newThumbnailPath;
            } else {
                unset($validated['thumbnail']);
            }

            $newSlug = Str::slug($validated['title']);
            if ($newSlug !== $project->slug) {
                $validated['slug'] = $newSlug;
            }
            $validated['is_featured'] = $request->boolean('is_featured');

            DB::transaction(function () use ($validated, $request, $project): void {
                $project->update($validated);

                if ($request->has('skill_ids')) {
                    $project->skills()->sync($request->skill_ids);
                }
            });

            if ($newThumbnailPath !== null && $oldThumbnail !== null && $oldThumbnail !== $newThumbnailPath) {
                // The old thumbnail path is no longer referenced.
                $this->deleteThumbnailPath($oldThumbnail, $project);
            }
        } catch (ValidationException $e) {
            throw $e;
        } catch (\Throwable $e) {
            report($e);

            return back()->withInput()
                ->with('error', 'The project could not be updated. Please try again — if it keeps failing, check storage/logs/laravel.log on the server.');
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

    /**
     * Set the project's main image (thumbnail shown on /projects cards).
     * Accepts either an uploaded file, or an existing gallery image
     * (`image_id`) to promote to main image without re-uploading it.
     */
    public function storeThumbnail(Request $request, Project $project): RedirectResponse
    {
        $validated = $request->validate([
            'thumbnail' => 'nullable|image|max:2048|required_without:image_id',
            'image_id' => 'nullable|integer|exists:project_images,id|required_without:thumbnail',
        ]);

        if ($request->hasFile('thumbnail')) {
            $oldThumbnail = $project->thumbnail;

            // Store the replacement first so a storage failure keeps
            // the current main image intact.
            $newThumbnailPath = $this->storeProjectImage($request->file('thumbnail'));

            if ($newThumbnailPath === null) {
                return back()->with('error', 'The main image could not be saved. Please check the server storage permissions and try again.');
            }

            $project->update(['thumbnail' => $newThumbnailPath]);

            if ($oldThumbnail !== null && $oldThumbnail !== $newThumbnailPath) {
                $this->deleteThumbnailPath($oldThumbnail, $project);
            }
        } else {
            $image = $project->images()->whereKey($validated['image_id'] ?? null)->first();

            if (! $image) {
                return back()->withErrors(['image_id' => 'That gallery image does not belong to this project.']);
            }

            $this->deleteThumbnailFile($project);
            $project->update(['thumbnail' => $image->path]);
        }

        $this->clearPortfolioCache();

        return back()->with('success', 'Main image updated successfully.');
    }

    public function destroyThumbnail(Project $project): RedirectResponse
    {
        $this->deleteThumbnailFile($project);

        $project->update(['thumbnail' => null]);

        $this->clearPortfolioCache();

        return back()->with('success', 'Main image removed.');
    }

    /**
     * Store an uploaded thumbnail, ensuring the target directory exists
     * first (a missing/unwritable storage directory on the server must
     * not bubble up as a 500). Returns null when storage fails; the
     * exception is reported so it lands in storage/logs/laravel.log.
     */
    private function storeProjectImage(UploadedFile $file): ?string
    {
        try {
            Storage::disk('public')->makeDirectory('projects');

            return $this->storeOptimizedImage($file, 'projects');
        } catch (\Throwable $e) {
            report($e);

            return null;
        }
    }

    /**
     * Delete a project's current thumbnail file from the public disk.
     */
    private function deleteThumbnailFile(Project $project): void
    {
        $this->deleteThumbnailPath($project->thumbnail, $project);
    }

    /**
     * Delete a thumbnail file by path. Skipped for imported absolute
     * URLs, and for gallery images promoted to main image, whose file
     * is still used by the gallery.
     */
    private function deleteThumbnailPath(?string $path, Project $project): void
    {
        if (! $path || Str::startsWith($path, ['http://', 'https://'])) {
            return;
        }

        if ($project->images()->where('path', $path)->exists()) {
            return;
        }

        if (Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
        }
    }

    public function storeImage(Request $request, Project $project): RedirectResponse
    {
        $validated = $request->validate([
            'image' => 'required|image|max:2048',
            'caption' => 'nullable|string|max:255',
        ]);

        $path = $this->storeProjectImage($request->file('image'));

        if ($path === null) {
            return back()->with('error', 'The image could not be saved. Please check the server storage permissions and try again.');
        }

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

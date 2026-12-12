<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use App\Traits\ClearsPortfolioCache;
use App\Traits\OptimizesImages;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SiteSettingsController extends Controller
{
    use ClearsPortfolioCache, OptimizesImages;

    public function edit(): Response
    {
        $settings = SiteSetting::getInstance();

        return Inertia::render('admin/settings/edit', [
            'settings' => $settings,
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'hero_headline' => 'nullable|string|max:255',
            'hero_subheadline' => 'nullable|string|max:500',
            'hero_cta_text' => 'nullable|string|max:255',
            'hero_cta_url' => 'nullable|string|max:255',
            'about_title' => 'nullable|string|max:255',
            'about_body' => 'nullable|string',
            'public_email' => 'nullable|email',
            'phone' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'site_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
            'available_for_hire' => 'boolean',
            'availability_label' => 'nullable|string|max:255',
            'profile_photo' => 'nullable|image|max:2048',
            'resume_file' => 'nullable|file|mimes:pdf|max:10240',
            'og_image' => 'nullable|image|max:2048',
        ]);

        $settings = SiteSetting::getInstance();

        // Handle profile photo upload
        if ($request->hasFile('profile_photo')) {
            if ($settings->profile_photo && Storage::disk('public')->exists($settings->profile_photo)) {
                Storage::disk('public')->delete($settings->profile_photo);
            }
            $validated['profile_photo'] = $this->storeOptimizedImage($request->file('profile_photo'), 'settings', 'public', 800);
        }

        // Handle resume upload
        if ($request->hasFile('resume_file')) {
            if ($settings->resume_file && Storage::disk('public')->exists($settings->resume_file)) {
                Storage::disk('public')->delete($settings->resume_file);
            }
            $validated['resume_file'] = $request->file('resume_file')->store('settings', 'public');
        }

        // Handle OG image upload
        if ($request->hasFile('og_image')) {
            if ($settings->og_image && Storage::disk('public')->exists($settings->og_image)) {
                Storage::disk('public')->delete($settings->og_image);
            }
            $validated['og_image'] = $this->storeOptimizedImage($request->file('og_image'), 'settings', 'public', 1200);
        }

        $validated['available_for_hire'] = $request->boolean('available_for_hire');
        $settings->update($validated);

        $this->clearPortfolioCache();

        return redirect()->route('admin.settings.edit')
            ->with('success', 'Settings updated successfully.');
    }
}

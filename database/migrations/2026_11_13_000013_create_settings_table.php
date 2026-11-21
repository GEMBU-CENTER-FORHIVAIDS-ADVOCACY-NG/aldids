<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('settings', function (Blueprint $table) {
            $table->id();

            // Hero section
            $table->string('hero_headline')->nullable();
            $table->string('hero_subheadline')->nullable();
            $table->string('hero_cta_text')->nullable();
            $table->string('hero_cta_url')->nullable();

            // About section
            $table->string('about_title')->nullable();
            $table->longText('about_body')->nullable();
            $table->string('profile_photo')->nullable();

            // Contact info
            $table->string('public_email')->nullable();
            $table->string('phone')->nullable();
            $table->string('location')->nullable();

            // Resume
            $table->string('resume_file')->nullable();

            // SEO
            $table->string('site_title')->nullable();
            $table->string('meta_description')->nullable();
            $table->string('og_image')->nullable();

            // Availability
            $table->boolean('available_for_hire')->default(false);
            $table->string('availability_label')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('settings');
    }
};

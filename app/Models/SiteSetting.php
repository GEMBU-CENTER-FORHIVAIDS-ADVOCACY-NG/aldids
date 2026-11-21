<?php

namespace App\Models;

use Database\Factories\SiteSettingFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property int $id
 * @property string|null $hero_headline
 * @property string|null $hero_subheadline
 * @property string|null $hero_cta_text
 * @property string|null $hero_cta_url
 * @property string|null $about_title
 * @property string|null $about_body
 * @property string|null $profile_photo
 * @property string|null $public_email
 * @property string|null $phone
 * @property string|null $location
 * @property string|null $resume_file
 * @property string|null $site_title
 * @property string|null $meta_description
 * @property string|null $og_image
 * @property bool $available_for_hire
 * @property string|null $availability_label
 */
class SiteSetting extends Model
{
    /** @use HasFactory<SiteSettingFactory> */
    use HasFactory;

    protected $table = 'settings';

    protected $fillable = [
        'hero_headline',
        'hero_subheadline',
        'hero_cta_text',
        'hero_cta_url',
        'about_title',
        'about_body',
        'profile_photo',
        'public_email',
        'phone',
        'location',
        'resume_file',
        'site_title',
        'meta_description',
        'og_image',
        'available_for_hire',
        'availability_label',
    ];

    protected function casts(): array
    {
        return [
            'available_for_hire' => 'boolean',
        ];
    }

    /**
     * Get the first (and only) settings record.
     */
    public static function getInstance(): self
    {
        return static::firstOrCreate([]);
    }
}

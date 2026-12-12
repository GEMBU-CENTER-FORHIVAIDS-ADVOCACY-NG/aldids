<?php

namespace App\Traits;

use GdImage;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;

trait OptimizesImages
{
    /**
     * Downscale an uploaded image to a standard display width, convert
     * it to WebP, store it, and return its path.
     *
     * $maxWidth is the largest width the image is ever displayed at
     * (callers pass the display size with ~2x headroom for retina).
     * Images are never upscaled. When GD/WebP support is unavailable,
     * the image cannot be decoded, or it is an animated GIF, the
     * original file is stored as-is so uploads never fail because of
     * the server environment.
     *
     * @throws RuntimeException when the upload cannot be stored
     */
    protected function storeOptimizedImage(
        UploadedFile $file,
        string $directory,
        string $disk = 'public',
        int $maxWidth = 1600,
        int $quality = 82
    ): string {
        $webp = $this->convertToWebp($file, $maxWidth, $quality);

        if ($webp !== null) {
            do {
                $path = rtrim($directory, '/').'/'.Str::random(40).'.webp';
            } while (Storage::disk($disk)->exists($path));

            if (Storage::disk($disk)->put($path, $webp) === false) {
                throw new RuntimeException('Unable to store the uploaded image.');
            }

            return $path;
        }

        $path = $file->store($directory, $disk);

        if ($path === false) {
            throw new RuntimeException('Unable to store the uploaded image.');
        }

        return $path;
    }

    /**
     * Decode, auto-rotate, downscale, and encode the upload as WebP.
     * Returns the encoded bytes, or null when conversion is not
     * possible/safe for this file.
     */
    private function convertToWebp(UploadedFile $file, int $maxWidth, int $quality): ?string
    {
        if (! extension_loaded('gd') || ! function_exists('imagewebp')) {
            return null;
        }

        $contents = @file_get_contents($file->getRealPath());

        if ($contents === false) {
            return null;
        }

        $mime = $file->getMimeType() ?? '';

        // Animated GIFs would lose their animation as a static WebP.
        if ($mime === 'image/gif' && substr_count($contents, "\x00\x21\xF9\x04") > 1) {
            return null;
        }

        $image = @imagecreatefromstring($contents);

        if ($image === false) {
            return null;
        }

        try {
            $image = $this->fixImageOrientation($image, $file->getRealPath());

            if ($mime === 'image/png' || $mime === 'image/webp') {
                imagepalettetotruecolor($image);
                imagealphablending($image, false);
                imagesavealpha($image, true);
            }

            $width = imagesx($image);

            if ($width > $maxWidth) {
                $height = max(1, (int) round(imagesy($image) * $maxWidth / $width));
                $resized = imagescale($image, $maxWidth, $height);

                if ($resized !== false) {
                    imagedestroy($image);
                    $image = $resized;
                }
            }

            ob_start();
            $encoded = imagewebp($image, null, $quality);
            $data = ob_get_clean();
            imagedestroy($image);

            return $encoded && $data !== false && $data !== '' ? $data : null;
        } catch (\Throwable) {
            imagedestroy($image);

            return null;
        }
    }

    /**
     * Apply the EXIF orientation flag (phone photos are commonly stored
     * rotated) so the converted image displays upright.
     */
    private function fixImageOrientation(GdImage $image, string $path): GdImage
    {
        if (! function_exists('exif_read_data')) {
            return $image;
        }

        $orientation = (int) (@exif_read_data($path)['Orientation'] ?? 0);

        $rotated = match ($orientation) {
            3 => imagerotate($image, 180, 0),
            6 => imagerotate($image, -90, 0),
            8 => imagerotate($image, 90, 0),
            default => null,
        };

        if ($rotated === false || $rotated === null) {
            return $image;
        }

        imagedestroy($image);

        return $rotated;
    }
}

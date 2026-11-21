<?php

namespace App\Traits;

use Illuminate\Http\UploadedFile;
use RuntimeException;

trait OptimizesImages
{
    /**
     * Store an uploaded image and return its path.
     *
     * WebP conversion can be layered on later by installing intervention/image;
     * until then the original upload is stored as-is.
     *
     * @throws RuntimeException when the upload cannot be stored
     */
    protected function storeOptimizedImage(
        UploadedFile $file,
        string $directory,
        string $disk = 'public'
    ): string {
        $path = $file->store($directory, $disk);

        if ($path === false) {
            throw new RuntimeException('Unable to store the uploaded image.');
        }

        return $path;
    }
}

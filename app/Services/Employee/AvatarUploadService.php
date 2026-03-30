<?php

namespace App\Services\Employee;

use Illuminate\Support\Facades\Storage;
use Intervention\Image\Facades\Image;

class AvatarUploadService
{
    private const UPLOAD_PATH = 'employee/photo';

    public function store(mixed $photo): string
    {
        $image     = Image::make($photo);
        $extension = explode('/', $image->mime())[1];
        $filename  = 'avatar_' . substr(time(), 5) . '.' . $extension;

        $image->save(storage_path('app/public/uploads/' . self::UPLOAD_PATH . '/' . $filename));

        return self::UPLOAD_PATH . '/' . $filename;
    }

    public function delete(string $path): void
    {
        if ($path && Storage::exists('public/uploads/' . $path)) {
            Storage::delete('public/uploads/' . $path);
        }
    }

    public function replace(mixed $newPhoto, string $oldPath): string
    {
        $this->delete($oldPath);

        return $this->store($newPhoto);
    }
}

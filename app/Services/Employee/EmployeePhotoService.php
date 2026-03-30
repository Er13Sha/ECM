<?php

namespace App\Services\Employee;

class EmployeePhotoService
{
    public function publicPath(?string $photo): string
    {
        if ($photo && file_exists(public_path('storage/uploads/' . $photo))) {
            return '/storage/uploads/' . $photo;
        }

        return '/storage/uploads/employee/photo/avatar.jpg';
    }

    public function absoluteUrl(?string $photo): string
    {
        return rtrim(config('app.url'), '/') . $this->publicPath($photo);
    }

    public function base64(?string $photo): string
    {
        $path = public_path(ltrim($this->publicPath($photo), '/'));
        if (!file_exists($path)) {
            return '';
        }

        return 'data:image/jpeg;base64,' . base64_encode(file_get_contents($path));
    }
}

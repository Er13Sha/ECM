<?php

namespace App\Contracts;

use Illuminate\Support\Collection;

interface NotificationServiceInterface
{
    public function listForCurrentUser(): Collection;

    public function store(array $data): void;

    public function markAsRead(int $notificationId): void;

    public function clearCurrentUser(): Collection;
}

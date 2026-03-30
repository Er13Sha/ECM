<?php

namespace App\Contracts;

use App\Models\Employee;
use App\Models\User;

interface CurrentUserContextInterface
{
    public function user(): ?User;

    public function employee(): ?Employee;

    public function userId(): ?int;

    public function employeeId(): ?int;

    public function hasRole(string $role): bool;

    public function can(string $permission): bool;
}

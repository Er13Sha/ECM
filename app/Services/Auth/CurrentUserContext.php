<?php

namespace App\Services\Auth;

use App\Contracts\CurrentUserContextInterface;
use App\Models\Employee;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class CurrentUserContext implements CurrentUserContextInterface
{
    private ?User $user = null;
    private bool $resolved = false;

    public function user(): ?User
    {
        $this->resolve();

        return $this->user;
    }

    public function employee(): ?Employee
    {
        return $this->user()?->employee;
    }

    public function userId(): ?int
    {
        return $this->user()?->id;
    }

    public function employeeId(): ?int
    {
        return $this->employee()?->id;
    }

    public function hasRole(string $role): bool
    {
        return (bool) $this->user()?->hasRole($role);
    }

    public function can(string $permission): bool
    {
        return (bool) $this->user()?->can($permission);
    }

    private function resolve(): void
    {
        if ($this->resolved) {
            return;
        }

        $this->resolved = true;

        $userId = Auth::id();
        if (!$userId) {
            return;
        }

        $this->user = User::with([
            'role',
            'employee.department',
            'employee.profession',
            'employee.employee_status',
            'employee.employee_file',
            'employee.user.role',
            'employee.actingEmployee',
        ])->find($userId);
    }
}

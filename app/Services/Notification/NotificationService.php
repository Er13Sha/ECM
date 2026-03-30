<?php

namespace App\Services\Notification;

use App\Contracts\CurrentUserContextInterface;
use App\Contracts\NotificationServiceInterface;
use App\Models\Notification;
use App\Models\NotificationViewer;
use Illuminate\Support\Collection;

class NotificationService implements NotificationServiceInterface
{
    public function __construct(
        private CurrentUserContextInterface $currentUserContext
    ) {
    }

    public function listForCurrentUser(): Collection
    {
        $employee = $this->currentUserContext->employee();
        $user = $this->currentUserContext->user();
        if (!$employee || !$user) {
            return collect();
        }

        $notificationIds = NotificationViewer::where('employee_id', $employee->id)
            ->pluck('notification_id')
            ->all();

        $notifications = Notification::whereNotIn('id', $notificationIds)
            ->orderByDesc('created_at')
            ->get();

        return $notifications->filter(function ($notify) use ($employee, $user) {
            if ($notify->employee_id !== null) {
                if ($user->hasRole('admin') || $user->hasRole('support')) {
                    return true;
                }

                if ($notify->employee_id !== $employee->id) {
                    return false;
                }

                if ($notify->type !== 'application') {
                    return true;
                }

                $payload = json_decode($notify->data);
                return isset($payload->status) && (int) $payload->status > 1;
            }

            return true;
        })->values();
    }

    public function store(array $data): void
    {
        $notification = new Notification();
        $notification->description = $data['description'];
        $notification->type = $data['type'];
        $notification->employee_id = $data['employee_id'] ?: null;
        $notification->data = $data['data'];
        $notification->save();
    }

    public function markAsRead(int $notificationId): void
    {
        $employeeId = $this->currentUserContext->employeeId();
        if (!$employeeId) {
            return;
        }

        NotificationViewer::firstOrCreate([
            'employee_id' => $employeeId,
            'notification_id' => $notificationId,
        ]);
    }

    public function clearCurrentUser(): Collection
    {
        $employeeId = $this->currentUserContext->employeeId();
        if (!$employeeId) {
            return collect();
        }

        $existingIds = NotificationViewer::where('employee_id', $employeeId)
            ->pluck('notification_id')
            ->all();

        $notifications = Notification::select('id')
            ->whereNotIn('id', $existingIds)
            ->get();

        foreach ($notifications as $item) {
            NotificationViewer::firstOrCreate([
                'employee_id' => $employeeId,
                'notification_id' => $item->id,
            ]);
        }

        return collect($existingIds);
    }
}

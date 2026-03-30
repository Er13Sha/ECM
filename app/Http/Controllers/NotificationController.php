<?php

namespace App\Http\Controllers;

use App\Contracts\NotificationServiceInterface;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function __construct(
        private NotificationServiceInterface $notificationService
    ) {
    }

    public function list(): JsonResponse
    {
        return response()->json($this->notificationService->listForCurrentUser());
    }

    public function store($data): void
    {
        if ($data instanceof Request) {
            $data = $data->all();
        }

        $this->notificationService->store($data);
    }

    public function check($id): JsonResponse
    {
        $this->notificationService->markAsRead((int) $id);

        return response()->json('saved');
    }

    public function clear(): JsonResponse
    {
        return response()->json($this->notificationService->clearCurrentUser());
    }
}

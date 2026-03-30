<?php


namespace App\Services\Application;

use App\Contracts\CurrentUserContextInterface;
use App\Contracts\NotificationServiceInterface;
use App\Models\Application;
use App\Models\ApplicationFile;
use App\Repositories\Application\ApplicationRepository;
use Exception;
use Illuminate\Support\Facades\Storage;

class ApplicationService
{
    public function __construct(
        private ApplicationRepository $applicationRepository,
        private NotificationServiceInterface $notificationService,
        private CurrentUserContextInterface $currentUserContext
    ) {
    }

    public function getCollection($request): array
    {
        return ['items' => $this->applicationRepository->getAll()];
    }

    public function sendNotification($application_id, $employee_id, $status_id, $description)
    {
        $notification_data = [
            'description' => $description,
            'type' => 'application',
            'data' => json_encode(['id' => $application_id, 'subtitle' => 'Service Desk(Заявка)', 'status' => $status_id]),
            'employee_id' => $employee_id
        ];
        $this->notificationService->store($notification_data);
    }

    public function delete($application_id)
    {
        $application = Application::find($application_id);
        $employeeId = $this->currentUserContext->employeeId();

        $can = false;
        if($application && $application->employee_id === $employeeId){
            $can = true;
        }

        try {
            if($can) {
                $files = ApplicationFile::where('application_id', $application->id)->get();
                if (count($files) > 0) {
                    foreach ($files as $file) {
                        $path = 'public/uploads/application/' . $file->name;
                        if (Storage::exists($path)) {
                            Storage::delete($path);
                        }
                        $file->delete();
                    }
                }
                $application->delete($application->id);
                return ['success' => true];
            }
        } catch (Exception $e) {
            return ['success' => false, 'message' => $e->getMessage()];
        }
    }
}

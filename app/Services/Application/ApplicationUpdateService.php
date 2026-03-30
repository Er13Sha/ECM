<?php


namespace App\Services\Application;

use App\Contracts\CurrentUserContextInterface;
use Exception;
use App\Models\Application;
use App\Repositories\Application\ApplicationRepository;

class ApplicationUpdateService
{
    public function __construct(
        private ApplicationRepository $applicationRepository,
        private ApplicationService $applicationService,
        private CurrentUserContextInterface $currentUserContext
    ) {
    }

    public function update($request, $id): array
    {
        $application = Application::find($id);

        try {
            $data = $this->applicationRepository->update([
                'status_id' => $request->status,
                'executor_id' => $this->currentUserContext->employeeId(),
            ], $application->id);

            if($data) {
                if ($data->status_id === 3) {
                    $this->applicationService->sendNotification($data->id, $data->employee_id, $data->status_id, 'Заявка №' . $data->id . ' выполнена');
                }
                if ($data->status_id === 2) {
                    $this->applicationService->sendNotification($data->id, $data->employee_id, $data->status_id, 'Заявка №' . $data->id . ' взята в работу');
                }
            }
            return ['success' => true, 'data' => $data];
        } catch (Exception $e) {
            return ['success' => false, 'message' => $e->getMessage()];
        }
    }
}

<?php


namespace App\Repositories\Application;

use App\Contracts\CurrentUserContextInterface;
use App\Http\Resources\ApplicationResource;
use App\Models\Application;
use Illuminate\Http\Request;

class ApplicationRepository
{
    public function __construct(
        private CurrentUserContextInterface $currentUserContext
    ) {
    }

    public function getAll()
    {
        $user = $this->currentUserContext->user();
        $employeeId = $this->currentUserContext->employeeId();
        if (!$user) {
            return ApplicationResource::collection(collect());
        }

        if ($user->can('execute_application')) {
            $applications = Application::whereIn('application_category_id', [1,2])
                ->orWhere('employee_id', $employeeId)
                ->orderByDesc('created_at')
                ->get();
        } elseif ($user->hasRole('admin')) {
            $applications = Application::with('application_category')
                ->orderByDesc('created_at')
                ->get();
        } else {
            $applications = Application::with('application_category')
                ->where('employee_id', $employeeId)
                ->orderByDesc('created_at')
                ->get();
        }

        return ApplicationResource::collection($applications->unique('id'));
    }

    public function create($data)
    {
        if ($data instanceof Request) {
            $data = $data->all();
        }

        $application = new Application();
        $application->text = $data['text'];
        $application->application_category_id = $data['category_id'];
        $application->employee_id = $data['employee_id'];
        $application->status_id = 1;
        $application->priority_id = 2;
        $application->save();

        return $application;
    }

    public function update($data, $id)
    {
        if ($data instanceof Request) {
            $data = $data->all();
        }

        $application = Application::find($id);
        $application->status_id = $data['status_id'];
        $application->executor_id = $data['executor_id'];
        $application->save();

        return $application;
    }
}

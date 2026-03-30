<?php

namespace App\Services\ProjectService;

use App\Contracts\CurrentUserContextInterface;
use App\Contracts\MailerInterface;
use App\Http\Resources\ProjectResource;
use App\Models\Employee;
use App\Models\Project;
use App\Models\ProjectEmployee;
use App\Models\ProjectFile;
use App\Services\File\FileStore;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class ProjectService
{
    public function __construct(
        private FileStore $file_store_service,
        private CurrentUserContextInterface $currentUserContext,
        private MailerInterface $mailer
    ) {
    }


    public function list($query): JsonResponse
    {
        $employee_id = $this->currentUserContext->employeeId();

        if ($this->currentUserContext->hasRole('admin')) {
            $project = Project::with(['employee', 'employees.employee', 'files', 'status'])
                ->orderByDesc('created_at')
                ->paginate(1000);
            return response()->json(ProjectResource::collection($project), Response::HTTP_OK);
        } else {
            $project_employee = ProjectEmployee::where('employee_id', $employee_id)->get();
            $project_ids = [];
            foreach ($project_employee as $item) {
                $project_ids[] = $item->project_id;
            }
            $project = Project::with(['employee', 'employees.employee', 'files', 'status'])
                ->whereIn('id', $project_ids)
                ->orderByDesc('created_at')
                ->paginate(1000);

            return response()->json(ProjectResource::collection($project), Response::HTTP_OK);
        }
    }


    public function get($query, $id): JsonResponse
    {
        $project = Project::with(['employee', 'employees.employee', 'files', 'status'])->find($id);
        $employee_id = $this->currentUserContext->employeeId();
        $project_employee = ProjectEmployee::where('employee_id', $employee_id)
            ->where('project_id', $id)
            ->first();
        if($project_employee || $this->currentUserContext->hasRole('admin')) {
            return response()->json(new ProjectResource($project), Response::HTTP_OK);
        }

        return response()->json(['message' => 'forbidden'], Response::HTTP_FORBIDDEN);
    }

    public function store($query): JsonResponse
    {

        $validator = Validator::make($query->all(),
            [
                'name' => 'required|max:512',
                'employees' => 'required',
            ]
        );

        if ($validator->fails()) {
            return response()->json(
                $validator->messages(),
                Response::HTTP_EXPECTATION_FAILED
            );
        }

        $employee_ids = json_decode($query->employees);
        $files = $query->files;

        $employee_id = $this->currentUserContext->employeeId();
        $project = new Project();
        $project->name = $query->name;
        $project->description = $query->description;
        $project->employee_id = $employee_id;
        $project->status_id = 1;

        if ($project->save()) {
            if (count($employee_ids) > 0) {

                foreach ($employee_ids as $id) {
                    $params = $query->merge([
                        'employee_id' => $id,
                        'project_id' => $project->id
                    ]);

//                    $this->inviteProjectEmployee($params);
                }
                $this->storeProjectEmployee($project->id, $employee_ids);
            }

            if ($files) {
                $this->storeProjectFile($project->id, $files);
            }
        }
        return response()->json($project);
    }

    public function update($query, $id): JsonResponse
    {

        $validator = Validator::make($query->all(),
            [
                'name' => 'required|max:512',
                'employees' => 'required',
            ]
        );

        if ($validator->fails()) {
            return response()->json(
                $validator->messages(),
                Response::HTTP_EXPECTATION_FAILED
            );
        }

        $employee_ids = explode(',', $query->employees);
        $files = $query->file('files');

        $employee_id = $this->currentUserContext->employeeId();
        $project = Project::find($id);
        $project->name = $query->name;
        $project->description = $query->description;
        $project->employee_id = $employee_id;
        $project->status_id = 1;

        if ($project->save()) {
            if (count($employee_ids) > 0) {
                $this->storeProjectEmployee($project->id, $employee_ids);
            }

            if ($files) {
                $this->storeProjectFile($project->id, $files);
            }
        }
        return response()->json($project);
    }

    public function storeProjectEmployee($project_id, $employee_ids): JsonResponse
    {

        if (count($employee_ids) === 0) {
            return response()->json(
                ['message' => ['Не выбран сотрудник из списка']],
                Response::HTTP_EXPECTATION_FAILED
            );
        }

        $duplicateEmployeeIds = [];
        for ($i = 0; $i < count($employee_ids); $i++) {
            $employee_find = ProjectEmployee::where('employee_id', $employee_ids[$i])->where('project_id', $project_id)->first();
            if (!$employee_find) {
                $project_employee = new ProjectEmployee();
                $project_employee->project_id = $project_id;
                $project_employee->employee_id = $employee_ids[$i];
                $project_employee->save();
                $request = new Request();
                $params = $request->merge([
                    'project_id' => $project_id,
                    'employee_id' => $employee_ids[$i]
                ]);
//                $this->inviteProjectEmployee($params);
            } else {
                $duplicateEmployeeIds[] = $employee_find->employee_id;
            }
        }

        $duplicates = Employee::query()
            ->whereIn('id', $duplicateEmployeeIds)
            ->get()
            ->map(function ($employee) {
                return [
                    'employee' => $employee,
                    'message' => 'Уже добавлены',
                ];
            })
            ->values();

        return response()->json(['message' => $duplicates], Response::HTTP_OK);
    }

    public function delete($id): JsonResponse
    {
        $project = Project::find($id);

        $project_files = ProjectFile::where('project_id', $project->id);
        foreach ($project_files->get() as $file) {
            if (Storage::exists('public/uploads/' . $file->file)) {
                Storage::delete('public/uploads/' . $file->file);
                $project_files->delete();
            }
        }
        $project->delete();
        return response()->json(['message' => 'success'], Response::HTTP_OK);
    }

    public function storeProjectFile($project_id, $files)
    {
        foreach ($files as $file) {
            $filename = $this->file_store_service->store($file, 'project');
            $project_employee = new ProjectFile();
            $project_employee->project_id = $project_id;
            $project_employee->name = str_replace('/', '', strstr($filename, '/'));
            $project_employee->file = $filename;
            $project_employee->save();
        }
    }


    public function inviteProjectEmployee($query): JsonResponse
    {
        $project = Project::find($query->project_id);
        $projectUrl = rtrim(config('services.ecm.frontend_url'), '/') . '/project/' . $project->id . '/show';

        $title = 'Рабочий проект';
        $body = "Вас приглашают в рабочий проект \n" . "Наименование: " . $project->name . "\n" . $project->description . "\n" . 'Ссылка: ' . $projectUrl;

        $email = Employee::query()
            ->whereKey($query->employee_id)
            ->value('email');
        if ($email) {
            $this->mailer->sendRaw($email, $title, $body);
        }
        return response()->json(['message' => 'success'], Response::HTTP_OK);
    }

    public function removeProjectEmployee($query)
    {
        $project_employee = ProjectEmployee::where('employee_id', $query->employee_id)->delete();
        return response()->json(['message' => 'success'], Response::HTTP_OK);
    }

}

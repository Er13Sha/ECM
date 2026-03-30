<?php


namespace App\Services\Application;

use App\Contracts\CurrentUserContextInterface;
use App\Models\ApplicationFile;
use App\Repositories\Application\ApplicationRepository;
use Exception;
use Illuminate\Support\Facades\Validator;

class ApplicationCreateService
{
    public function __construct(
        private ApplicationRepository $applicationRepository,
        private ApplicationService $applicationService,
        private CurrentUserContextInterface $currentUserContext
    ) {
    }

    public function create($request): array
    {
        try {
            $this->validate($request);
            $data = $this->store($request);
            $this->uploadFile($data->id, $request);
            $this->applicationService->sendNotification($data->id, $data->employee_id, $data->status_id, 'Новая заявка №'. $data->id);
            return ['success' => true, 'data' => $data];
        } catch (Exception $e) {
            return ['success' => false, 'message' => $e->getMessage()];
        }
    }

    private function validate($request)
    {
        $validator = Validator::make($request->all(),
            [
                'text' => 'required|string',
                'category' => 'required|integer',
            ],
        );

        if ($validator->fails()) {
            abort(400, $validator->messages()->first());
        }
    }

    private function store($request){
        $data = $this->applicationRepository->create([
            'text' => $request->text,
            'category_id' => (int)$request->category,
            'employee_id' => $this->currentUserContext->employeeId(),
        ]);

        return $data;
    }

    private function uploadFile($id, $request)
    {
        if ($request['files'] && count($request['files']) > 0) {
            foreach ($request['files'] as $key => $f) {
                $original_name = time() . '_' . $f->getClientOriginalName();
                $extension = $f->getClientOriginalExtension();
                $filename = 'application/' . $original_name;
                $f->move(public_path('storage/uploads/application'), $original_name);
                $file = new ApplicationFile;
                $file->application_id = $id;
                $file->file = $filename;
                $file->name = $original_name;
                $file->file_type = $extension;
                $file->save();
            }
        }
    }
}

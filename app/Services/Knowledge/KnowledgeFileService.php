<?php

namespace App\Services\Knowledge;

use App\DTO\KnowledgeDTO\KnowledgeFileFormDTO;
use App\DTO\KnowledgeDTO\KnowledgeFormDTO;
use App\Http\Resources\EmployeeSimpleResource;
use App\Repositories\EmployeeRepository;
use App\Repositories\Knowledge\KnowledgeFileRepository;
use App\Repositories\Knowledge\KnowledgeRepository;
use App\Services\File\FileStore;
use Carbon\Carbon;
use Illuminate\Support\Facades\Validator;
use InvalidArgumentException;
use Spatie\DataTransferObject\Exceptions\UnknownProperties;
use App\Models\KnowledgeFile;

class KnowledgeFileService
{
    protected FileStore $fileStore;
    protected KnowledgeRepository $knowledgeRepository;
    protected EmployeeRepository $employeeRepository;
    protected KnowledgeImageService $imageService;

    public function __construct(FileStore $fileStore, KnowledgeRepository $knowledgeRepository, EmployeeRepository $employeeRepository, KnowledgeImageService $imageService)
    {
        $this->fileStore = $fileStore;
        $this->imageService = $imageService;
        $this->employeeRepository = $employeeRepository;
        $this->knowledgeRepository = $knowledgeRepository;
    }

    public function store($request, $knowledgeId)
    {
        $validator = Validator::make($request->all(), [
            'date_start' => 'required',
            'date_approve' => 'required',
        ]);

        $knowledge = $this->knowledgeRepository->getKnowledgeById($knowledgeId);

        if ($validator->fails()) {
            throw new InvalidArgumentException($validator->messages());
        }

            $employee = new EmployeeSimpleResource($this->employeeRepository->getCurrentEmployee());

        if($request->static_file){
            $filename = $this->fileStore->store($request->static_file, 'docs/regulation');
}else{
         return $lastKnowledgeFile = KnowledgeFile::where('knowledge_id', $knowledgeId)
                ->orderBy('created_at', 'desc')
                ->first();
        $filename = '';
}
        $params = new KnowledgeFileFormDTO([
            'employee_id' => $employee->id,
            'knowledge_id' => $knowledgeId,
            'department_id' => ($request->department_id) ? $request->department_id : $employee->department_id,
            'static_file' => $filename,
            'date_start' => strtotime(Carbon::parse($request->date_start)),
            'date_approve' => strtotime(Carbon::parse($request->date_approve)),
            'name' => ($request->name) ? $request->name : $knowledge->name,
            'agency' => $request->agency,
        ]);

        $knowledge_file = app(KnowledgeFileRepository::class)->storeKnowledgeFile($params);


        if ($knowledge_file && $filename) {
            $this->imageService->convertPDFtoJPG([
                'id' => $knowledge_file->id,
                "file" => $knowledge_file->file
            ]);
        }


        return $knowledge_file;
    }

}




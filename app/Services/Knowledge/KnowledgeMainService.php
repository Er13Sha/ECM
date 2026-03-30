<?php

namespace App\Services\Knowledge;

use App\DTO\KnowledgeDTO\KnowledgeFormDTO;
use App\DTO\KnowledgeDTO\KnowledgeWithAttributeDTO;
use App\Http\Controllers\NotificationController;
use App\Http\Resources\KnowledgeFileResource;
use App\Http\Resources\KnowledgeResource;
use App\Models\Knowledge;
use App\Models\KnowledgeFile;
use App\Repositories\Knowledge\KnowledgeRepository;
use Illuminate\Support\Facades\Validator;
use InvalidArgumentException;

class KnowledgeMainService
{
    protected KnowledgeDynamicFileService $dynamicFileService;
    protected KnowledgeImageService $imageService;
    protected KnowledgeFileService $fileService;
    protected KnowledgeRepository $repository;

    public function __construct(KnowledgeFileService $fileService, KnowledgeDynamicFileService $dynamicFileService, KnowledgeRepository $repository, KnowledgeImageService $imageService)
    {
        $this->dynamicFileService = $dynamicFileService;
        $this->fileService = $fileService;
        $this->repository = $repository;
        $this->imageService = $imageService;
    }

    public function store($query): array
    {
        $validator = Validator::make($query->all(), [
            'name' => 'required',
            'file_type_id' => 'required|int'
        ]);

        if ($validator->fails()) {
            throw new InvalidArgumentException($validator->messages());
        }
        $params = new KnowledgeFormDTO($query->all());
        $knowledge = $this->repository->storeKnowledge($params);
        $data['knowledge'] = $knowledge;

        if ($knowledge) {
            //store knowledge file
            $knowledge_file = $this->fileService->store($query, $knowledge->id);

            //store dynamic file
            if($knowledge_file && $query->dynamic) {
                $this->dynamicFileService->store($query->dynamic, $knowledge->id, $knowledge_file->id);
            }

            $notification_data = [
                'description' => $knowledge_file->name,
                'type' => 'knowledge',
                'data' => json_encode(['id' => $knowledge_file->knowledge_id, 'subtitle' => 'ВНД']),
                'employee_id' => '',
            ];
            //store new knowledge notification for employees
            app(NotificationController::class)->store($notification_data);

            $data['file'] = $knowledge_file;
        }

        return $data;
    }

    //refresh current knowledge file with add new
    public function refresh($query, $knowledgeId){
        if($query->file_type_id) {
            $knowledge = $this->repository->getKnowledgeById($knowledgeId);
            $query->merge(["name" => $knowledge->name]);
            $this->updateFields($query, $knowledgeId);
        }
        $knowledge_file = $this->fileService->store($query, $knowledgeId);

        //store dynamic file
        if($query->dynamic) {
            $this->dynamicFileService->store($query->dynamic, $knowledgeId, $knowledge_file->id);
        }
    }

    public function updateFields($query, $id): array
    {
        $knowledge = $this->repository->getKnowledgeById($id);

        if(!$query->file_type_id) {
            $query->merge(["file_type_id" => $knowledge->file_type_id]);
        }

        if(!$query->name){
            $query->merge(["name" => $knowledge->name]);
        }

        if($query->department_id){
            if(count($knowledge->file) > 0) {
                $knowledgeFile = KnowledgeFile::find($knowledge->file[0]->id);
                $knowledgeFile->department_id = $query->department_id;
                $knowledgeFile->save();
            }
        }

        if($query->agency){
            if(count($knowledge->file) > 0) {
                $knowledgeFile = KnowledgeFile::find($knowledge->file[0]->id);
                $knowledgeFile->agency = $query->agency;
                $knowledgeFile->save();
            }
        }

        $params = new KnowledgeFormDTO($query->all());
        $docs = $this->repository->updateKnowledge($id, $params);
        return ['updated'];
    }

    public function delete($knowledgeId): array
    {
        $this->imageService->delete($knowledgeId);
        $this->dynamicFileService->delete($knowledgeId);
        $this->repository->deleteKnowledge($knowledgeId);

        return ['deleted'];
    }

    public function getHistory($id): object
    {
        $repository = $this->repository->getKnowledgeHistoryById($id);
        return KnowledgeFileResource::collection($repository);
    }

    public function getById($id): object
    {
        $docs = $this->repository->getKnowledgeById($id);
        return new KnowledgeResource($docs);
    }

    public function getAll($query): array
    {
        $perPage = $query->pages > 0 ? (int)$query->pages : 10;
        $page = $query->page ?? 1;

        $params = new KnowledgeWithAttributeDTO($query->all());
        $paginatedDocs = $this->repository->getKnowledgeWithAttributes($params, $perPage, $page);

        return [
            'pages' => $paginatedDocs->lastPage(),
            'page' => $paginatedDocs->currentPage(),
            'items' => KnowledgeResource::collection($paginatedDocs),
            'count' => $paginatedDocs->total(),
        ];
    }

    public function expired($query, $id): object
    {
        $docs = Knowledge::find($id);
        $docs->expired = $query->expired;
        $docs->save();
        return new KnowledgeResource($docs);
    }
}

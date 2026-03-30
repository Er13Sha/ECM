<?php

namespace App\Repositories\Knowledge;

use App\DTO\KnowledgeDTO\KnowledgeFormDTO;
use App\DTO\KnowledgeDTO\KnowledgeWithAttributeDTO;
use App\Interfaces\Knowledge\KnowledgeRepositoryInterface;
use App\Models\Knowledge;
use App\Models\KnowledgeFile;
use Illuminate\Support\Facades\DB;

class KnowledgeRepository implements KnowledgeRepositoryInterface
{

    protected Knowledge $model;

    public function __construct(Knowledge $model)
    {
        $this->model = $model;
    }

    public function getAllKnowledge()
    {
        return $this->model->select(['knowledges.name', 'knowledges.file_type_id', 'knowledges.created_at', 'knowledges.id'], DB::raw('COUNT(knowledge_files.id) as total_responses'),
            DB::raw('MAX(CAST(knowledge_files.date_start AS CHAR)) as latest'))
            ->leftjoin('knowledge_files', function ($join) {
                $join->on('knowledge_files.knowledge_id', '=', 'knowledges.id');
            })->groupby('knowledges.id')->orderByDesc('knowledges.created_at')->get();
    }


    public function getKnowledgeWithAttributes(KnowledgeWithAttributeDTO|array $dto, int $perPage = 10, int $page = 1)
    {
        $model = $this->model
            ->select([
                'knowledges.name',
                'knowledges.expired',
                'knowledges.file_type_id',
                'knowledges.created_at',
                'knowledges.id',
                DB::raw('COUNT(knowledge_files.id) as total_responses'),
                DB::raw('MAX(CAST(knowledge_files.date_start AS CHAR)) as latest')
            ])
            ->leftJoin('knowledge_files', function ($join) {
                $join->on('knowledge_files.knowledge_id', '=', 'knowledges.id');
            })
            ->groupBy('knowledges.id')
            ->orderByDesc('knowledges.created_at');

        if (!empty($dto->agency)) {
            $model->where('knowledge_files.agency', 'like', '%' . $dto->agency . '%');
        }
        if (!empty($dto->name)) {
            $model->where('knowledges.name', 'like', '%' . $dto->name . '%');
        }
        if (!empty($dto->date_approve)) {
            $model->where('knowledge_files.date_approve', strtotime($dto->date_approve));
        }
        if (!empty($dto->date_entry)) {
            $model->where('knowledge_files.date_start', strtotime($dto->date_entry));
        }
        if (!empty($dto->file_type_id)) {
            $model->where('knowledges.file_type_id', $dto->file_type_id);
        }
        if (!empty($dto->department_id)) {
            $model->where('knowledge_files.department_id', $dto->department_id);
        }

        $model->where('knowledges.expired', (int)($dto->expired ?? 0));

        return $model->paginate($perPage, ['*'], 'page', $page);
    }

    public function getKnowledgeHistoryById($knowledgeId)
    {
        return KnowledgeFile::select('id', 'knowledge_id', 'name', 'file', 'created_at', 'date_start')->where('knowledge_id', $knowledgeId)->orderByDesc('date_start')->get();
    }

    public function getKnowledgeById($knowledgeId)
    {
        return $this->model->findOrFail($knowledgeId);
    }

    public function deleteKnowledge($knowledgeId)
    {
        $this->model->destroy($knowledgeId);
    }

    public function storeKnowledge(KnowledgeFormDTO|array $knowledgeDetails)
    {
        $details = [
            'name' => $knowledgeDetails->name,
            'file_type_id' => $knowledgeDetails->file_type_id,
        ];

        return $this->model->create($details);
    }

    public function updateKnowledge($knowledgeId, KnowledgeFormDTO|array $knowledgeDetails)
    {
        $knowledge = $this->getKnowledgeById($knowledgeId);
        $details = [
            'name' => $knowledgeDetails->name ? $knowledgeDetails->name : $knowledge->name,
            'file_type_id' => $knowledgeDetails->file_type_id ? $knowledgeDetails->file_type_id : $knowledge->file_type_id,
        ];
        return $this->model->whereId($knowledgeId)->update($details);
    }

}

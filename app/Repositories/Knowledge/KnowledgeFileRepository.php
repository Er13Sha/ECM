<?php

namespace App\Repositories\Knowledge;

use App\DTO\KnowledgeDTO\KnowledgeFileFormDTO;
use App\Interfaces\Knowledge\KnowledgeFileRepositoryInterface;
use App\Models\KnowledgeFile;

class KnowledgeFileRepository implements KnowledgeFileRepositoryInterface
{

    protected KnowledgeFile $model;

    public function __construct(KnowledgeFile $model)
    {
        $this->model = $model;
    }

    public function storeKnowledgeFile(KnowledgeFileFormDTO|array $knowledgeFileDetails)
    {
        $details = [
            'file' => $knowledgeFileDetails->static_file,
            'date_start' => $knowledgeFileDetails->date_start,
            'date_approve' => $knowledgeFileDetails->date_approve,
            'department_id' => $knowledgeFileDetails->department_id,
            'knowledge_id' => $knowledgeFileDetails->knowledge_id,
            'employee_id' => $knowledgeFileDetails->employee_id,
            'name' => $knowledgeFileDetails->name,
            'agency' => $knowledgeFileDetails->agency,
        ];

        return $this->model->create($details);
    }
}

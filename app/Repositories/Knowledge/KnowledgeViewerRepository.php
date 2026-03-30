<?php

namespace App\Repositories\Knowledge;

use App\Models\KnowledgeViewer;

class KnowledgeViewerRepository
{
    protected KnowledgeViewer $model;

    public function __construct(KnowledgeViewer $model)
    {
        $this->model = $model;
    }

    public function storeKnowledgeViewer($details){
        return $this->model->create($details);
    }

}

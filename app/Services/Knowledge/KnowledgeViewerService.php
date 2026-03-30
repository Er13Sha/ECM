<?php

namespace App\Services\Knowledge;

use App\Models\KnowledgeViewer;
use App\Repositories\EmployeeRepository;
use App\Repositories\Knowledge\KnowledgeViewerRepository;

class KnowledgeViewerService
{

    public function store($query): array
    {
        $employee = app(EmployeeRepository::class)->getCurrentEmployee();
        $viewer = KnowledgeViewer::where('employee_id', $employee->id)->where('knowledge_id', $query->id);
        $viewed = false;

        if ($viewer->count() > 0) {
            $viewed = true;
        }

        if (!$viewed) {
            app(KnowledgeViewerRepository::class)->storeKnowledgeViewer([
                'knowledge_id' => $query->id,
                'employee_id' => $employee->id,
            ]);
            $result = ['created successfully!'];
        } else {
            $result = ['also exist!'];
        }

        return $result;
    }
}

<?php

namespace App\Exports;

use App\Models\Knowledge;
use Maatwebsite\Excel\Concerns\Exportable;
use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class KnowledgeExport implements WithMultipleSheets
{
    use Exportable;

    public function sheets(): array
    {
        $sheets = [];
        $knowledges = Knowledge::select('id', 'name')->get();

        foreach ($knowledges as $knowledge) {
            $sheets[] = new KnowledgeSheet($knowledge);
        }

        return $sheets;
    }
}
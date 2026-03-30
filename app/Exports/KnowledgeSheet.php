<?php


namespace App\Exports;

use App\Models\Employee;
use App\Models\Knowledge;
use App\Models\KnowledgeViewer;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithColumnWidths;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithTitle;

class KnowledgeSheet implements FromCollection, WithHeadings, WithColumnWidths, WithTitle
{
    protected $knowledge;

    public function __construct(Knowledge $knowledge)
    {
        $this->knowledge = $knowledge;
    }

    public function columnWidths(): array
    {
        return [
            'A' => 160,
        ];
    }

    public function headings(): array
    {
        return [
            $this->knowledge->name. ' - Не ознакомленные'
        ];
    }

    public function collection()
    {
        $viewerIds = KnowledgeViewer::where('knowledge_id', $this->knowledge->id)->pluck('employee_id')->toArray();
        $nonViewers = Employee::whereNotIn('id', $viewerIds)->get();
        $rows = [];

        foreach ($nonViewers as $employee) {
            $rows[] = [
                $employee->lastname . ' ' . $employee->firstname . ' ' . $employee->middlename,
            ];
        }

        return collect($rows);
    }

    public function title(): string
    {
        return $this->knowledge->name;
    }
}
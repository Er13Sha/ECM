<?php

namespace App\Exports;

use App\Http\Resources\EmployeeResource;
use App\Models\AgendaDescription;
use App\Models\Employee;
use App\Repositories\Agenda\AgendaRepository;
use App\Services\Agenda\AgendaSortByDepartmentStructureService;
use Illuminate\Contracts\View\View;
use Maatwebsite\Excel\Concerns\FromView;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithTitle;
use Maatwebsite\Excel\Events\AfterSheet;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class AgendaExport implements FromView, WithEvents, WithTitle, WithStyles
{
    protected $data;

    function __construct($data)
    {
        $this->data = $data;
    }

    public function styles(Worksheet $sheet): array
    {
        return [
            // Style the first row as bold text.
            1 => ['font' => ['bold' => true]],
        ];
    }

    public function title(): string
    {
        return 'Отчет к Аппаратному совещанию';
    }

    public function view(): View
    {
        $employee = Employee::where('user_id', auth()->user()->id)->first();

        if ($employee->id === 18 || $employee->id === 42 || $employee->id === 124 || $employee->id === 1) {
            $agenda = app(AgendaRepository::class)->getAgendaByDate($this->data->date);
        } else {
            $agenda = app(AgendaRepository::class)->getAgendaByDate($this->data->date)->where('employee_id', $employee->id);
        }
        $empls[] = $employee->id;
        $items = [];

        $sortedItems = app(AgendaSortByDepartmentStructureService::class)->run($agenda);

        foreach ($sortedItems as $item) {
            $employee_name = ($item->employee) ? $item->employee->lastname . ' ' . $item->employee->firstname . ' ' . $item->employee->middlename : '';
            $employee_profession = ($item->employee) ? $item->employee->profession->name : '';
            $employee_department = ($item->employee) ? $item->employee->department->name : '';

            $description_1 = AgendaDescription::where('agenda_id', $item->id)->where('category_id', 1)->get();
            $description_1_text = [];
            $description_2 = AgendaDescription::where('agenda_id', $item->id)->where('category_id', 2)->get();
            $description_2_text = [];
            $description_3 = AgendaDescription::where('agenda_id', $item->id)->where('category_id', 3)->get();
            $description_3_text = [];
            $description_4 = AgendaDescription::where('agenda_id', $item->id)->where('category_id', 4)->get();
            $description_4_text = [];
            foreach ($description_1 as $key => $descr) {
                $description_1_text[] = $key + 1 . ') ' . str_replace('-', '', $descr->description);
            }
            foreach ($description_2 as $key => $descr) {
                $description_2_text[] = $key + 1 . ') ' . str_replace('-', '', $descr->description);
            }
            foreach ($description_3 as $key => $descr) {
                $description_3_text[] = $key + 1 . ') ' . str_replace('-', '', $descr->description);
            }
            foreach ($description_4 as $key => $descr) {
                $description_4_text[] = $key + 1 . ') ' . str_replace('-', '', $descr->description);
            }

            $items[] = [
                $employee_name,
                $description_1_text,
                $description_2_text,
                $description_3_text,
                $description_4_text,
                $employee_department,
                'position' => $item->position,
                'parent' => $item->parent,
                $employee_profession,
            ];

            $empls[] = $item->employee->id;
        }

        if ($employee->id === 18 || $employee->id === 42 || $employee->id === 124 || $employee->id === 1) {
            foreach ($this->addEmployeeIfNotExist($empls) as $itemEmployee) {
                $items[] = $itemEmployee;
            }
        }

        $date = $this->data->date;
        array_multisort(array_column($items, "position"), SORT_ASC, $items);
        return view('templates.agenda', compact('items', 'date'));
    }


    public function addEmployeeIfNotExist($empls): array
    {
        $items = [];
        $employees = EmployeeResource::collection(Employee::whereIn('profession_id', [11, 13, 7, 9])->whereNotIn('id', array_unique($empls))->get());
        foreach ($employees as $empl) {
            $employee_name = $empl->lastname . ' ' . $empl->firstname . ' ' . $empl->middlename;
            $employee_profession = $empl->profession->name;
            $employee_department = $empl->department->name;
            $description_1_text = [];
            $description_2_text = [];
            $description_3_text = [];
            $description_4_text = [];

            if ($empl->profession_id === 13) {
                $position = ($empl->id * 10) + $empl->profession->position;
                $parent = 1;
            } else {
                if ($empl->profession_id === 11) {
                    $position = ($empl->department->parent_employee_id * 100) + $empl->profession->position;
                    $parent = 1;
                }
            }

            if ($empl->profession_id === 7 || $empl->profession_id === 9) {
                $position = ($empl->id * 1000) + $empl->profession->position;
                $parent = 1;
            } else {
                if ($empl->profession_id === 1) {
                    $position = ($empl->department->parent_employee_id * 1000) + $empl->profession->position;
                    $parent = 0;
                }
            }

            $items[] = [
                $employee_name,
                $description_1_text,
                $description_2_text,
                $description_3_text,
                $description_4_text,
                $employee_department,
                'position' => $position,
                'parent' => $parent,
                $employee_profession,
            ];
        }

        return $items;
    }

    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function (AfterSheet $event) {
                $columns = ["A", "B", "C", "D", "E", "F"];
                foreach ($columns as $column) {
                    $event->sheet->getDelegate()->getStyle($column)->getFont()->setSize(10);

                    $event->sheet->getDelegate()->getStyle('B2:E2')
                        ->getFill()
                        ->setFillType(\PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID)
                        ->getStartColor()
                        ->setARGB('FFCC99');

                    $event->sheet->getDelegate()->getStyle('B2:E2')
                        ->getAlignment()
                        ->setVertical(\PhpOffice\PhpSpreadsheet\Style\Alignment::VERTICAL_CENTER);

                    $event->sheet->getDelegate()->getStyle('A2:A100')
                        ->getAlignment()
                        ->setVertical(\PhpOffice\PhpSpreadsheet\Style\Alignment::VERTICAL_TOP);

                    $event->sheet->getDelegate()->getStyle('B2:B100')
                        ->getAlignment()
                        ->setVertical(\PhpOffice\PhpSpreadsheet\Style\Alignment::VERTICAL_TOP);


                    $event->sheet->getColumnDimension($column);
                    $event->sheet->getDelegate()->getRowDimension('1')->setRowHeight(30);
                    $event->sheet->getDelegate()->getRowDimension('2')->setRowHeight(30);

                    $event->sheet->getDelegate()->getColumnDimension('A')->setWidth(20);
                    $event->sheet->getDelegate()->getColumnDimension('B')->setWidth(20);
                    $event->sheet->getDelegate()->getColumnDimension('C')->setWidth(40);
                    $event->sheet->getDelegate()->getColumnDimension('D')->setWidth(40);
                    $event->sheet->getDelegate()->getColumnDimension('E')->setWidth(40);
                    $event->sheet->getDelegate()->getColumnDimension('F')->setWidth(40);
                }

            }
        ];
    }

}

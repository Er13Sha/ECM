<?php

namespace App\Exports;

use App\Models\Application;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithColumnFormatting;
use Maatwebsite\Excel\Concerns\WithColumnWidths;
use Maatwebsite\Excel\Concerns\WithEvents;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Events\AfterSheet;
use PhpOffice\PhpSpreadsheet\Style\NumberFormat;

class ApplicationExport implements FromCollection, WithMapping, WithHeadings, WithColumnFormatting, WithColumnWidths, WithEvents
{

    private $user;

    public function __construct($user)
    {
        $this->user = $user;
    }

    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        return Application::with(['executor', 'status'])->orderByDesc('created_at')->get();
    }

    public function map($row): array
    {
        return [
            $row->text,
            $row->created_at,
            $row->status->name,
            ($row->status && $row->status->id === 3) ? $row->updated_at : '',
            ($row->executor) ? $row->executor->lastname . ' ' . $row->executor->firstname : '',
        ];
    }

    public function headings(): array
    {
        return [
            'Текст',
            'Дата создания',
            'Статус',
            'Дата исполнения',
            'Исполнитель',
        ];
    }

    public function columnFormats(): array
    {
        return [
            'B' => NumberFormat::FORMAT_TEXT,
        ];
    }

    public function columnWidths(): array
    {
        return [
            'A' => 60,
            'B' => 30,
            'C' => 15,
            'D' => 30,
            'E' => 30,
        ];
    }

    public function registerEvents(): array
    {
        return [
            AfterSheet::class => function (AfterSheet $event) {
                $event->sheet->getStyle('A1:B' . $event->sheet->getHighestRow())
                    ->getAlignment()->setWrapText(true);
            }
        ];
    }
}

<?php
namespace App\Imports;
set_time_limit(0);

use App\Models\FullCycle;
use App\Models\FullCycleImport;
use Maatwebsite\Excel\Concerns\Importable;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithCalculatedFormulas;
use Maatwebsite\Excel\Concerns\WithStartRow;

class FullCycleFileImport implements ToModel, WithStartRow, WithCalculatedFormulas
{
    use Importable;

    protected FullCycleImport $fullCycleImport;

    public function __construct($fullCycleImport)
    {
        $this->fullCycleImport = $fullCycleImport;
    }

    public function model(array $row)
    {
        if (empty(array_filter($row, fn($value) => !is_null($value) && trim($value) !== ''))) {
            return null;
        }

        if (!$row) {
            return null;
        }

        return new FullCycle([
            'company_name' => $row[0] ?? null, // Наименование компании
            'waste_type' => $row[1] ?? null, // Вид отхода
            'report_id' => $row[2] ?? null, // Номер отчета
            'report_range' => $row[3] ?? null, // Отчетный период
            'poz_id' => $row[4] ?? null, // № ПОЗ
            'poz_dt' => $row[5] ? $this->transformDate($row[5]) : null, // дата ПОЗ
            'weight' => $row[6] ?? null, // Масса
            'full_cycle_import_id' => $this->fullCycleImport->id,
        ]);
    }

    public function startRow(): int
    {
        return 2; // Начать со второй строки, чтобы пропустить заголовки
    }

    protected function transformDate($value)
    {
        if (!$value) return null;

        try {
            return \PhpOffice\PhpSpreadsheet\Shared\Date::excelToDateTimeObject($value)->format('Y-m-d H:i');
        } catch (\Throwable $e) {
            return date('Y-m-d H:i', strtotime($value));
        }
    }
}

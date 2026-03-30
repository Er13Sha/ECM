<?php

namespace App\Imports;

use App\Models\Notary;
use App\Models\NotaryRegion;
use Maatwebsite\Excel\Concerns\Importable;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class NotariesImport implements ToModel, WithHeadingRow
{
   use Importable;

   public function __construct($notaryImport)
   {
      $this->notaryImport = $notaryImport;
   }

   public function model(array $row)
   {
      if($row) {
         if (strtolower($row["nomer_gosudarstvennoi_licenzii"]) != strtolower('деятельность прекращена!')
         && strtolower($row["nomer_gosudarstvennoi_licenzii"]) != strtolower('деятельность прекращена')
            ) {
            if($row["region"]) {
               $region = NotaryRegion::where('title', $row["region"])->first();
               if(!$region) {
                  NotaryRegion::create([
                     'title' => $row["region"]
                  ]);
               }
            }
            return new Notary([
               'title' => $row["fio"],
               'license_id' => $row["nomer_gosudarstvennoi_licenzii"],
               'license_dt' => \PhpOffice\PhpSpreadsheet\Shared\Date::excelToDateTimeObject($row["data_vydaci_licenzii"])->format('d/m/Y'),
               'region' => $row["region"],
               'address' => $row["adres_ofisa"],
               'phone' => $row["kontakty"],
               'user_id' => auth()->user()->id,
               'notary_import_id' => $this->notaryImport->id,
            ]);
         }
      }
   }
}

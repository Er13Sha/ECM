<?php

namespace App\DTO\Agenda;

use Spatie\DataTransferObject\DataTransferObject;

class AgendaFormDTO extends DataTransferObject
{
    public int $date;
    public int $employee_id;
}

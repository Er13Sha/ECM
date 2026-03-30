<?php

namespace App\DTO\Agenda;

use Spatie\DataTransferObject\DataTransferObject;

class AgendaDescriptionFormDTO extends DataTransferObject
{
    public int $agenda_id;
    public int $category_id;
    public int $date;
    public string $description;
}

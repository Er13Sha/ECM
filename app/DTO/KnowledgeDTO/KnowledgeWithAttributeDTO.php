<?php

namespace App\DTO\KnowledgeDTO;

use Spatie\DataTransferObject\DataTransferObject;

class KnowledgeWithAttributeDTO extends DataTransferObject
{
    public string|null $name;
    public string|null $agency;
    public int|null $file_type_id;
    public int|null $department_id;
    public string|null $date_approve;
    public string|null $date_entry;
    public int|null $expired;
}

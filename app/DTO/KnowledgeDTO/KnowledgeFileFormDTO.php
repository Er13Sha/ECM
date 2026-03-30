<?php

namespace App\DTO\KnowledgeDTO;

use Spatie\DataTransferObject\DataTransferObject;

class KnowledgeFileFormDTO extends DataTransferObject
{
    public string $name;
    public string|null $agency;
    public string $static_file;
    public int $date_start;
    public int $date_approve;
    public int $department_id;
    public int $knowledge_id;
    public int $employee_id;

}

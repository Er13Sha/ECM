<?php

namespace App\DTO\KnowledgeDTO;

use Spatie\DataTransferObject\DataTransferObject;

class KnowledgeFormDTO extends DataTransferObject
{
    public string $name;
    public int $file_type_id;
    
}

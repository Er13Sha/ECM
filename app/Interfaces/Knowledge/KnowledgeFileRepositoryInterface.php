<?php

namespace App\Interfaces\Knowledge;

interface KnowledgeFileRepositoryInterface
{
    public function storeKnowledgeFile(array $knowledgeFileDetails);
}

<?php

namespace App\Interfaces\Knowledge;

interface KnowledgeRepositoryInterface
{
    public function getAllKnowledge();
    public function getKnowledgeWithAttributes(array $knowledgeDetails);
    public function getKnowledgeById($knowledgeId);
    public function deleteKnowledge($knowledgeId);
    public function storeKnowledge(array $knowledgeDetails);
    public function updateKnowledge($knowledgeId, array $knowledgeDetails);
}

<?php

namespace App\Repositories\Agenda;

use App\DTO\Agenda\AgendaDescriptionFormDTO;
use App\Interfaces\Agenda\AgendaDescriptionRepositoryInterface;
use App\Models\AgendaDescription;

class AgendaDescriptionRepository implements AgendaDescriptionRepositoryInterface
{
    protected AgendaDescription $model;

    public function __construct(AgendaDescription $model)
    {
        $this->model = $model;
    }

    public function storeAgendaDescription(AgendaDescriptionFormDTO|array $dto)
    {
        return $this->model->create($dto->toArray());
    }

    public function deleteAgendaDescriptionByWhereAgendaId($id)
    {
        return $this->model->where('agenda_id', $id)->delete();
    }
}

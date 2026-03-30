<?php

namespace App\Repositories\Agenda;

use App\DTO\Agenda\AgendaFormDTO;
use App\Interfaces\Agenda\AgendaRepositoryInterface;
use App\Models\Agenda;

class AgendaRepository implements AgendaRepositoryInterface
{
    protected Agenda $model;

    public function __construct(Agenda $model)
    {
        $this->model = $model;
    }

    public function getAllAgenda()
    {
        return $this->model->select('date')->orderByDesc('date')->get()->unique('date');
    }

    public function getAgendaById($id)
    {
        return $this->model->findOrFail($id);
    }

    public function getAgendaByDate($agendaDate)
    {
        return $this->model->select('id', 'date', 'employee_id')->with(['employee' => function($query){
            $query->select('id', 'acting');
        }, 'description' => function($query) {
            $query->select('id', 'agenda_id', 'category_id', 'description');
        }, 'protocol'])->where('date', $agendaDate)->get();
    }

    public function getAgendaEmployeeByDate($agendaDate, $employeeId)
    {
        return $this->model->where('date', $agendaDate)->where('employee_id', $employeeId)->first();
    }


    public function storeAgenda(AgendaFormDTO|array $dto)
    {
        return $this->model->create($dto->toArray());
    }
}

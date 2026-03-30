<?php

namespace App\Services\Agenda;

use App\Http\Resources\AgendaResource;
use App\Http\Resources\EmployeeAgendaResource;
use App\Repositories\Agenda\AgendaRepository;

class AgendaSortByDepartmentStructureService
{
    protected AgendaRepository $repository;

    public function __construct(AgendaRepository $repository)
    {
        $this->repository = $repository;
    }

    public function run($data): array
    {
        $result = [];

        foreach ($data as $item) {
            if ($item->employee) {
                $empls[] = $item->employee->id;

                $item->employee->loadMissing(['actingEmployee', 'profession', 'department']);
                $item->acting_employee = $item->employee->actingEmployee ? new EmployeeAgendaResource($item->employee->actingEmployee) : null;
                $item->employee = new EmployeeAgendaResource($item->employee);

                $item->position = ($item->employee->department->parent_employee_id * 1000) + $item->employee->profession->position;
                $item->parent = 0;

                if ($item->employee->profession_id === 8) {
                    $item->position = $item->employee->profession->position;
                    $item->parent = 1;
                }

                if ($item->employee->profession_id === 13) {
                    $item->position = ($item->employee->id * 10) + $item->employee->profession->position;
                    $item->parent = 1;
                } else {
                    if ($item->employee->profession_id === 11) {
                        $item->position = ($item->employee->department->parent_employee_id * 10) + $item->employee->profession->position;
                        $item->parent = 1;
                    }
                }

                if ($item->employee->profession_id === 7 || $item->employee->profession_id === 9) {
                    $item->position = ($item->employee->id * 1000) + $item->employee->profession->position;
                    $item->parent = 1;
                } else {
                    if ($item->employee->profession_id === 1) {
                        $item->position = ($item->employee->department->parent_employee_id * 1000) + $item->employee->profession->position;
                        $item->parent = 0;
                    }
                }

                $result[] = $item;
            }

            array_multisort(array_column($result, "position"), SORT_ASC, $result);
        }

        return $result;
    }
}

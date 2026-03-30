<?php

namespace App\Services\Agenda;

use App\DTO\Agenda\AgendaFormDTO;
use App\Http\Resources\AgendaResource;
use App\Models\AgendaProtocolData;
use App\Models\Employee;
use App\Models\User;
use App\Repositories\Agenda\AgendaDescriptionRepository;
use App\Repositories\Agenda\AgendaRepository;
use App\Repositories\EmployeeRepository;
use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use InvalidArgumentException;

class AgendaMainService
{
    protected AgendaRepository $repository;
    protected AgendaSortByDepartmentStructureService $sortByDepartmentStructure;

    public function __construct(AgendaRepository $repository, AgendaSortByDepartmentStructureService $sortByDepartmentStructure)
    {
        $this->repository = $repository;
        $this->sortByDepartmentStructure = $sortByDepartmentStructure;
    }

    public function getAll($query): array
    {
        $employee = Employee::where('user_id', auth()->user()->id)->first();
        $can = false;

        $allowedProfessions = [1, 7, 9, 10, 11, 12, 13, 14, 15];
        if (in_array($employee->profession_id, $allowedProfessions)) {
            $can = true;
        }else {
            if(Auth::user()->hasRole('admin')) {
                $can = true;
            }else{
                $employees = Employee::select(['id', 'acting'])->get();
                if (count($employees) > 0) {
                    foreach ($employees as $item) {
                        if ($item->acting === $employee->id) {
                            $can = true;
                        }
                    }
                }
            }
        }

        if($can) {
            $pageItems = 10;
            $agenda = $this->repository->getAllAgenda();

            $sorted = [];
            foreach ($agenda->paginate($pageItems) as $res) {
                $item = $this->repository->getAgendaByDate($res->date);

                //sort by department structure
                $items = $this->sortByDepartmentStructure->run($item);

                $sorted[] = [
                    'date' => $res->date,
                    'agenda' => (count($items) > 0) ? AgendaResource::collection($items) : [],
                ];
            }

            return [
                'pages' => round(count($agenda) / $pageItems),
                'page' => $query->page,
                'data' => $sorted
            ];
        }
    }

    public function store($query): array
    {

        $employee = Employee::where('user_id', auth()->user()->id)->first();
        $can = false;

        $allowedProfessions = [1, 7, 9, 10, 11, 12,13,14, 15];
        if (in_array($employee->profession_id, $allowedProfessions)) {
            $can = true;
        }else {
            $employees = Employee::select(['id', 'acting'])->get();
            if (count($employees) > 0) {
                foreach ($employees as $item) {
                    if ($item->acting === $employee->id) {
                        $can = true;
                    }
                }
            }
        }

        if($can) {
            $date = Carbon::parse(new \DateTime('next monday'))->format('Y-m-d');
            $timestamp = Carbon::parse($date . ' 00:00:00')->timestamp;
            $employee = app(EmployeeRepository::class)->getCurrentEmployee();

            $params = new AgendaFormDTO([
                'date' => $timestamp,
                'employee_id' => $employee->id,
            ]);

            $agenda = $this->repository->getAgendaEmployeeByDate($timestamp, $employee->id);

            if (!$agenda) {
                $agenda = $this->repository->storeAgenda($params);
                $agenda_protocol_data = AgendaProtocolData::where('date', $timestamp)->first();
                if (!$agenda_protocol_data) {
                    $agenda_protocol = new AgendaProtocolData;
                    $agenda_protocol->date = $timestamp;
                    $agenda_protocol->save();
                }
            }

            if ($agenda) {
                app(AgendaDescriptionService::class)->store([
                        'descriptions' => $query->descriptions,
                        'date' => $timestamp,
                        'agenda_id' => $agenda->id,
                    ]
                );
            }

            return ['success'];
        }
    }

    public function update($query, $id): array
    {
        $agenda = $this->repository->getAgendaById($id);
        if ($agenda) {
            app(AgendaDescriptionRepository::class)->deleteAgendaDescriptionByWhereAgendaId($agenda->id);
            app(AgendaDescriptionService::class)->store([
                    'descriptions' => $query->descriptions,
                    'date' => $agenda->date,
                    'agenda_id' => $agenda->id,
                ]
            );
        }
        return ['success'];
    }
}

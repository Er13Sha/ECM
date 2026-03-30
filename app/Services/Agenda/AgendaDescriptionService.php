<?php

namespace App\Services\Agenda;

use App\DTO\Agenda\AgendaDescriptionFormDTO;
use App\Repositories\Agenda\AgendaDescriptionRepository;
use Illuminate\Support\Facades\Validator;
use InvalidArgumentException;

class AgendaDescriptionService
{
    protected AgendaDescriptionRepository $repository;

    public function __construct(AgendaDescriptionRepository $repository)
    {
        $this->repository = $repository;
    }

    public function store(array $query)
    {
        $validator = Validator::make($query, [
            'date' => 'required|integer',
            'agenda_id' => 'required|integer',
            'descriptions' => 'required'
        ]);

        if ($validator->fails()) {
            throw new InvalidArgumentException($validator->messages());
        }

        foreach (json_decode($query['descriptions']) as $el) {
            $params = new AgendaDescriptionFormDTO([
                'date' => $query['date'],
                'agenda_id' => $query['agenda_id'],
                'category_id' => $el->category,
                'description' => $el->text,
            ]);
            if($el->text && $el->text != '') {
                $this->repository->storeAgendaDescription($params);
            }
        }
    }

}

<?php

namespace App\Interfaces\Agenda;

interface AgendaRepositoryInterface
{
    public function getAllAgenda();
    public function getAgendaByDate($agendaDate);
//    public function getAgendaById($agendaId);
    public function storeAgenda(array $agendaDetails);
}

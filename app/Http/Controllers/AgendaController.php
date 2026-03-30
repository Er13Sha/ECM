<?php

namespace App\Http\Controllers;

use App\Models\Agenda;
use App\Models\AgendaDescription;
use App\Models\AgendaFile;
use App\Models\AgendaProtocolData;
use App\Models\Employee;
use App\Services\Agenda\AgendaMainService;
use Carbon\Carbon;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class AgendaController extends Controller
{

    protected AgendaMainService $agendaService;

    public function __construct(AgendaMainService $agendaService)
    {
        $this->agendaService = $agendaService;
    }

    public function list(Request $request): JsonResponse
    {
        $result = ['status' => 200];
        try {
            $result['data'] = $this->agendaService->getAll($request);
        } catch (Exception $e) {
            $result = [
                'status' => 500,
                'error' => $e->getMessage()
            ];
        }

        return response()->json($result, $result['status']);
    }

    public function get($id): \Illuminate\Http\JsonResponse
    {
        $agenda = Agenda::with('employee', 'description', 'protocol')->find($id);
        return response()->json($agenda);
    }

    public function store(Request $request): JsonResponse
    {
        $result = ['status' => 200];
        try {
            $result['data'] = $this->agendaService->store($request);
        } catch (Exception $e) {
            $result = [
                'status' => 500,
                'error' => $e->getMessage()
            ];
        }

        return response()->json($result, $result['status']);
    }

    public function check(Request $request): \Illuminate\Http\JsonResponse
    {
        $agenda_desc = AgendaDescription::find($request->id);
        $agenda_desc->date = time();
        $agenda_desc->category_id = 1;
        $agenda_desc->save();

        return response()->json($agenda_desc);
    }

    public function update(Request $request, $id): JsonResponse
    {

        $result = ['status' => 200];
        try {
            $result['data'] = $this->agendaService->update($request, $id);
        } catch (Exception $e) {
            $result = [
                'status' => 500,
                'error' => $e->getMessage()
            ];
        }

        return response()->json($result, $result['status']);

    }

    public function destroy($id): \Illuminate\Http\JsonResponse
    {
        $agenda = Agenda::find($id);
        $agenda_desc = AgendaDescription::where('agenda_id', $id);
        if ($agenda_desc) {
            $agenda_desc->delete();
            $agenda->delete();
        }

        return response()->json(
            [
                'success' => 'deleted successfully!',
            ],
            Response::HTTP_OK
        );
    }
}

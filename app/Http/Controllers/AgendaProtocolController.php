<?php

namespace App\Http\Controllers;

use App\Http\Resources\AgendaProtocolResource;
use App\Models\AgendaProtocol;
use App\Models\AgendaProtocolData;
use App\Services\File\FileStore;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Validator;
use PDF;
use Storage;
use Carbon\Carbon;
use App\Models\Agenda;
use App\Models\AgendaDescription;

class AgendaProtocolController extends Controller
{

    public function list(): \Illuminate\Http\JsonResponse
    {
        $data = AgendaProtocolData::all();
        $res = [];
        foreach ($data as $item) {
            $res[] = [
                'id' => $item->id,
                'file' => ($item->file) ? '/storage/uploads/'.$item->file : '',
                'date' => $item->date,
            ];
        }
        return response()->json($res);
    }

    public function get($id): \Illuminate\Http\JsonResponse
    {
        $agenda_protocol_data = new AgendaProtocolResource(AgendaProtocolData::find($id));
        $agenda_protocol = AgendaProtocol::where('date', $agenda_protocol_data->date)->get();

        $description = [];

        foreach ($agenda_protocol as $item) {
            $description[] = [
                'description' => $item->description,
                'employees' => json_decode($item->employee_ids)
            ];
        }

        $data = [
            'protocol_data' => $agenda_protocol_data,
            'protocol' => $description
        ];
        return response()->json($data);
    }

    public function file($id, Request $request)
    {

        $original_name = time() . '_' . $request->file->getClientOriginalName();
        $filename = "agenda/protocol/" . $original_name;
        $request->file->move(public_path('storage/uploads/agenda/protocol/'), $original_name);

        $data = AgendaProtocolData::find($id);
        $data->file = $filename;
        $data->save();

        return response()->json($data->file);
    }

    public function store(Request $request): \Illuminate\Http\JsonResponse
    {

        $validator = Validator::make($request->all(),
            [
                'date' => 'required',
                'manager' => 'required',
                'executor' => 'required'
            ],
            [
                'required' => 'Поля :attribute не может быть пустым.'
            ]
        );

        if ($validator->fails()) {
            return response()->json($validator->messages(),
                Response::HTTP_EXPECTATION_FAILED
            );
        }

        $agenda_protocols = AgendaProtocol::where('date', $request->date)->get();
        if ($agenda_protocols->count() > 0) {
            AgendaProtocol::where('date', $request->date)->delete();
        }

        $agenda_description = AgendaDescription::where('category_id', 4)->where('date', $request->date)->get();
        if ($agenda_description->count() > 0) {
            AgendaDescription::where('category_id', 4)->where('date', $request->date)->delete();
        }

        $agendaProtocolData = AgendaProtocolData::where('date', $request->date)->first();
        $agendaProtocolData->manager = $request->manager;
        $agendaProtocolData->present_employee_ids = $request->present_employees;
        $agendaProtocolData->absent_employee_ids = $request->absent_employees;

        if ($request->file) {
            $file = $request->file;
            $original_name = time() . '_' . $file->getClientOriginalName();
            $filename = "agenda/protocol/" . $original_name;
            $file->move(public_path('storage/uploads/agenda/protocol'), $original_name);
            $agendaProtocolData->file = $filename;
        }
        $agendaProtocolData->save();
        foreach (json_decode($request->messages) as $item) {
            $agendaProtocol = new AgendaProtocol;
            $agendaProtocol->description = $item->description;
            if ($item->employees) {
                $agendaProtocol->employee_ids = $item->employees;
            }
            $agendaProtocol->date = $request->date;
            if ($agendaProtocol->save()) {
                $item_employees = json_decode($item->employees);
                if (isset($item_employees)) {
                    if ($item_employees && count($item_employees) > 0) {
                        foreach ($item_employees as $id) {
                            $agenda = Agenda::where('date', $request->date)->where('employee_id', $id)->first();
                            if ($agenda) {
                                $agenda_description = new AgendaDescription;
                                $agenda_description->description = $item->description;
                                $agenda_description->agenda_id = $agenda->id;
                                $agenda_description->category_id = 4;
                                $agenda_description->date = $request->date;
                                $agenda_description->save();
                            } else {
                                $agenda = new Agenda();
                                $agenda->employee_id = $id;
                                $agenda->date = $request->date;
                                $agenda->save();
                                $agenda_description = new AgendaDescription;
                                $agenda_description->description = $item->description;
                                $agenda_description->agenda_id = $agenda->id;
                                $agenda_description->category_id = 4;
                                $agenda_description->date = $request->date;
                                $agenda_description->save();
                            }
                        }
                    }
                }
            }
        }

        $this->generatePDF($request);

        return response()->json($request);
    }

    public function generatePDF($data)
    {
        $protocol = AgendaProtocolData::find($data['id']);
        $protocol->protocol_file = 'agenda/protocol/' . $data['id'] . time() . 'protocol.pdf';
        $protocol->save();

        // retreive all records from db
        $pdf = PDF::loadView('templates.protocol', compact('data'));
        $pdf->setPaper('a4', 'portrait')->setWarnings(false);

        $pdf->save(public_path('storage/uploads/agenda/protocol/' . $data['id'] . time() . 'protocol.pdf'));
    }

}

<?php

namespace App\Http\Controllers;

use App\Exports\AgendaExport;
use App\Exports\ApplicationExport;
use App\Exports\DocsContractExport;
use App\Exports\EmployeeExport;
use App\Exports\KnowledgeExport;
use App\Http\Resources\KnowledgeResource;
use App\Models\Employee;
use App\Models\Knowledge;
use App\Models\PollingChoice;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;

class ExportController extends Controller
{
    public function employee_export(Request $request): \Symfony\Component\HttpFoundation\BinaryFileResponse
    {
        return Excel::download(new EmployeeExport($request), 'employee.xlsx');
    }

    public function docs_contract_export(Request $request): \Symfony\Component\HttpFoundation\BinaryFileResponse
    {
        return Excel::download(new DocsContractExport($request), 'contracts.xlsx');
    }

    public function agenda_export(Request $request): \Symfony\Component\HttpFoundation\BinaryFileResponse
    {
        return Excel::download(new AgendaExport($request), 'agenda.xlsx', \Maatwebsite\Excel\Excel::XLSX);
    }

    public function application_export(Request $request): \Symfony\Component\HttpFoundation\BinaryFileResponse
    {
        $user = Employee::where('user_id', auth()->user()->id)->first();
        return Excel::download(new ApplicationExport($user->id), 'application.xlsx', \Maatwebsite\Excel\Excel::XLSX);
    }

//    public function knowledge_viewers(){
//        $knowledges = KnowledgeResource::collection(Knowledge::with(['viewer'])->orderBy('name')->get());
//
//        return $knowledges;
//    }

    public function export_informed(Request $request){
        return Excel::download(new KnowledgeExport(), 'knowledge.xlsx', \Maatwebsite\Excel\Excel::XLSX);
    }
}

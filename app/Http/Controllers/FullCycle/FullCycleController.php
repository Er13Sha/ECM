<?php

namespace App\Http\Controllers\FullCycle;

use App\Http\Controllers\Controller;
use App\Http\Resources\FullCycleResource;
use App\Imports\FullCycleFileImport;
use App\Models\FullCycle;
use App\Models\FullCycleGenerate;
use App\Models\FullCycleImport;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;

class FullCycleController extends Controller
{

    public function getWithFilter(Request $request): JsonResponse
    {
        $import = FullCycleImport::orderByDesc('id')->first();
        $query = FullCycle::query();

        if($import) {
            $items = $query->where('full_cycle_import_id', $import->id)->with('generated')->get();
            return response()->json($items);
        }

        return response()->json([]);
    }

    public function getAll(Request $request): JsonResponse
    {
        $query = FullCycle::query();

        if ($request->has('address')) {
            $query->where('address', 'like', '%' . $request->address . '%');
        }

        if ($request->has('region')) {
            $query->where('region', 'like', '%' . $request->region . '%');
        }
        $notaries = $query->with('generated')->get();

        return response()->json($notaries);
    }

    public function getAllGenerate(Request $request): JsonResponse
    {
        $query = FullCycleGenerate::query();
        $notaries = $query->with('employee')->orderByDesc('id')->get();

        return response()->json(FullCycleResource::collection($notaries));
    }


    public function getById($id): JsonResponse
    {
        $notary = FullCycle::find($id);
        $notary->generated;
        return response()->json($notary);
    }

    public function import(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|file|mimes:xlsx,xls,csv'
        ]);

        $file = $request->file('file');

        $original_name = time() . '_' . $file->getClientOriginalName();
        $filename = 'full_cycle' . '/' . $original_name;
        $notaryImport = new FullCycleImport();
        $notaryImport->user_id = auth()->user()->id;
        $notaryImport->file = $filename;

        if ($notaryImport->save()) {
            Excel::import(new FullCycleFileImport($notaryImport), $file);
            $file->move(public_path('storage/uploads/' . 'full_cycle'), $original_name);
        }

        return response()->json([
            'message' => 'Данные загружены успешно!',
            'data' => $notaryImport
        ]);
    }

    public function generate(Request $request): JsonResponse
    {
        if (FullCycleGenerate::where('generated_id', $request->id)->first()) {
            return response()->json(['message' => 'Уже была сгенерирована!'], 402);
        }
        $gen = new FullCycleGenerate();
        $gen->generated_dt = time();
        $gen->generated_id = $request->id;
        $gen->company_name = $request->companyName;
        $gen->waste_type = $request->wasteType;
        $gen->report_id = $request->reportId;
        $gen->report_range = $request->reportRange;
        $gen->poz_id = $request->pozId;
        $gen->poz_dt = $request->pozDt;
        $gen->weight = $request->weight;
        $gen->user_id = auth()->user()->id;
        $gen->save();
        return response()->json(['Успешно сгенерирована!']);
    }

    public function delete($id): JsonResponse
    {
        $notary = FullCycle::find($id);
        $notary->delete();
        return response()->json(['Данные успешно удалены!']);
    }
}

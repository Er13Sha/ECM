<?php

namespace App\Http\Controllers\Notary;

use App\Http\Controllers\Controller;
use App\Http\Resources\NotaryResource;
use App\Imports\NotariesImport;
use App\Models\Notary;
use App\Models\NotaryGenerate;
use App\Models\NotaryImport;
use App\Models\NotaryRegion;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;

class NotaryController extends Controller
{

   public function getWithFilter(Request $request): JsonResponse
   {
      $notaryImport = NotaryImport::orderByDesc('id')->first();
      $query = Notary::query();

      if ($request->has('address')) {
         $query->where('address', 'like', '%'.$request->address.'%');
      }

      if ($request->has('region')) {
         $query->where('region', 'like', '%'.$request->region.'%');
      }
      $notaries = $query->where('notary_import_id', $notaryImport->id)->with('generated')->get();

      return response()->json($notaries);
   }

   public function getAll(Request $request): JsonResponse
   {
      $query = Notary::query();

      if ($request->has('address')) {
         $query->where('address', 'like', '%'.$request->address.'%');
      }

      if ($request->has('region')) {
         $query->where('region', 'like', '%'.$request->region.'%');
      }
      $notaries = $query->with('generated')->get();

      return response()->json($notaries);
   }

   public function getAllGenerate(Request $request): JsonResponse
   {
      $query = NotaryGenerate::query();
      $notaries = $query->with('employee')->orderByDesc('id')->get();

      return response()->json(NotaryResource::collection($notaries));
   }


   public function getById($id): JsonResponse
   {
      $notary = Notary::find($id);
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
      $filename = 'notary' . '/' . $original_name;
      $notaryImport = new NotaryImport();
      $notaryImport->user_id = auth()->user()->id;
      $notaryImport->file = $filename;

      if (NotaryRegion::exists()) {
          NotaryRegion::query()->delete();
      }

      if($notaryImport->save()) {
         Excel::import(new NotariesImport($notaryImport), $file);
         $file->move(public_path('storage/uploads/' . 'notary'), $original_name);
      }

      return response()->json([
         'message' => 'Данные загружены успешно!',
         'data' => $notaryImport
      ]);
   }

   public function generate(Request $request): JsonResponse
   {
      if(NotaryGenerate::where('generated_id', $request->id)->first()){
         return response()->json(['message' => 'Уже была сгенерирована!'], 402);
      }
      $gen = new NotaryGenerate();
      $gen->generated_dt = time();
      $gen->generated_id = $request->id;
      $gen->notary_name = $request->notary_name;
      $gen->region = $request->region;
      $gen->contacts = $request->contacts;
      $gen->address = $request->address;

      $gen->user_id = auth()->user()->id;
      $gen->save();
      return response()->json(['Успешно сгенерирована!']);
   }


   public function delete($id): JsonResponse
   {
      $notary = Notary::find($id);
      $notary->delete();
      return response()->json(['Данные успешно удалены!']);
   }

   public function getRegions(): JsonResponse
   {
      $items = NotaryRegion::get();
      return response()->json($items);
   }
}

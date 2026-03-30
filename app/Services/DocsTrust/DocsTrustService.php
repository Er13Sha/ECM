<?php

namespace App\Services\DocsTrust;

use App\Contracts\CurrentUserContextInterface;
use App\Http\Resources\DocsTrustFileResource;
use App\Http\Resources\DocsTrustResource;
use App\Models\DocsTrust;
use App\Models\DocsTrustAdditional;
use App\Models\DocsTrustFile;
use App\Models\DocsTrustFolder;
use App\Services\File\FileStore;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use function collect;
use function response;

class DocsTrustService
{
    public function __construct(
        private FileStore $file_store_service,
        private CurrentUserContextInterface $currentUserContext
    ) {
    }

    public function catalog($query): JsonResponse
    {
        $years = [];
        foreach (DocsTrust::with('docs_trust_file')->get() as $data) {
            if ($data && $data->docs_trust_file && $data->docs_trust_file->date_expiration_end) {
                $year = Carbon::parse($data->docs_trust_file->date_expiration_end)->format('Y');
                $years[] = $year;
            }
        }

        $years = array_unique($years);

        return response()->json($years);

    }

    public function list($query): JsonResponse
    {
        $docsTrust = DocsTrust::with([
            'docs_trust_file.employee',
            'docs_trust_file.department',
            'docs_trust_file.profession',
        ])->orderByDesc('created_at');

        if ($query->name) {
            $docsTrust->where('name', 'like', '%' . $query->name . '%');
        }

        $docs_data = collect();
        foreach ($docsTrust->get() as $data) {
            if ($data && $data->docs_trust_file && $data->docs_trust_file->additional_id === NULL) {
                if (Carbon::parse($data->docs_trust_file->date_expiration_end)->format('Y') === $query->year) {
                    $docs_data->push([
                        'id' => $data->id,
                        'name' => $data->name,
                        'file' => new DocsTrustFileResource($data->docs_trust_file),
                    ]);
                }
            }
        }
        $result = [
            'year' => $query->year,
            'data' => $docs_data->values()->forPage($query->page, 20),
            'pages' => round(count($docs_data) / 20),
            'page' => $query->page
        ];
        return response()->json($result);
    }

    public function additional($query): JsonResponse
    {
        $docsTrust = DocsTrust::with([
            'docs_trust_file.employee',
            'docs_trust_file.department',
            'docs_trust_file.profession',
            'docs_trust_file.additional',
        ])->orderByDesc('created_at');

        if ($query->name) {
            $docsTrust->where('name', 'like', '%' . $query->name . '%');
        }

        $docs_data = collect();
        $catalog = DocsTrustFolder::find($query->catalog_id);
        $year = $catalog->year;

        foreach ($docsTrust->get() as $data) {
            if ($data && $data->docs_trust_file && $data->docs_trust_file->additional_id !== NULL) {
                $additional = $data->docs_trust_file->additional;
                if ($additional && $additional->name === $catalog->name) {
                    $docs_data->push([
                        'id' => $data->id,
                        'name' => $data->name,
                        'file' => new DocsTrustFileResource($data->docs_trust_file),
                    ]);
                }
            }
        }
        $result = [
            'year' => $year,
            'data' => $docs_data->values()->forPage($query->page, 20),
            'pages' => round(count($docs_data) / 20),
            'page' => $query->page
        ];
        return response()->json($result);
    }

    public function history($id): JsonResponse
    {
        $docs_file = DocsTrustFile::with(['employee', 'department', 'profession'])
            ->where('docs_trust_id', $id)
            ->orderByDesc('date')
            ->get();
        return response()->json(DocsTrustFileResource::collection($docs_file));
    }

    public function store($query): JsonResponse
    {

        $valid = $this->dataValidation($query);
        if ($valid && $valid['status'] === 'failed') {
            return response()->json(
                $valid['data'],
                Response::HTTP_EXPECTATION_FAILED
            );
        }

        $docsTrust = new DocsTrust();
        $docsTrust->name = $query->name;
        if ($docsTrust->save()) {
            $this->docsTrustFileStore($query, $docsTrust->id);
        }

        $result = new DocsTrustResource($docsTrust);

        return response()->json($result, Response::HTTP_OK);
    }

    public function dataValidation($query)
    {
        $validator = Validator::make($query->all(),
            [
                'file' => 'required|mimes:pdf,docx',
                'warrant_id' => 'required|numeric',
                'department_id' => 'required|numeric',
                'date' => 'required',
                'date_start' => 'required',
                'date_end' => 'required',
            ]
        );

        if ($validator->fails()) {
            return [
                'status' => 'failed',
                'data' => $validator->messages()
            ];
        }
    }

    public function docsTrustFileStore($query, $id)
    {
        $path = 'docs/trust';
        $docsTrustFile = new DocsTrustFile();
        $docsTrustFile->employee_id = $this->currentUserContext->employeeId();
        $docsTrustFile->warrant_id = $query->warrant_id . '-C';
        $docsTrustFile->direction = $query->direction;
        $docsTrustFile->date = strtotime($query->date);
        $docsTrustFile->date_expiration_start = strtotime($query->date_start);
        $docsTrustFile->date_expiration_end = strtotime($query->date_end);
        $docsTrustFile->department_id = $query->department_id;
        $docsTrustFile->docs_trust_id = $id;
        $docsTrustFile->file = $this->file_store_service->store($query->file, $path);
        $docsTrustFile->profession_id = $query->profession_id;
        $docsTrustFile->agent = $query->agent;
        $docsTrustFile->docs_type = $query->docs_type;

        if (isset($query->folder) && $query->folder != '') {
            $additional = new DocsTrustAdditional;
            $additional->name = $query->folder;
            $additional->year = Carbon::parse($query->date_end)->format('Y');
            $additional->save();
            $docsTrustFile->additional_id = $additional->id;
        }

        $docsTrustFile->save();

    }

    public function update($query, $id): JsonResponse
    {
        $valid = $this->dataValidation($query);
        if ($valid && $valid['status'] === 'failed') {
            return response()->json(
                $valid['data'],
                Response::HTTP_EXPECTATION_FAILED
            );
        }

        $docsTrust = DocsTrust::find($id);
        $this->docsTrustFileStore($query, $docsTrust->id);

        $result = new DocsTrustResource($docsTrust);

        return response()->json($result, Response::HTTP_OK);
    }

    public function delete($id): JsonResponse
    {
        $docsTrust = DocsTrust::find($id);
        $files = DocsTrustFile::where('docs_trust_id', $id)->get();

        foreach ($files as $file) {
            if (Storage::exists('public/uploads/' . $file->file)) {
                Storage::delete('public/uploads/' . $file->file);
            }

            $file->delete();
        }
        $docsTrust?->delete();

        $result = 'record deleted successfully';

        return response()->json($result, Response::HTTP_OK);
    }

    public function get($id): JsonResponse
    {
        $docs = DocsTrust::with([
            'docs_trust_file.employee',
            'docs_trust_file.department',
            'docs_trust_file.profession',
        ])->find($id);
        $result = new DocsTrustResource($docs);

        return response()->json($result, Response::HTTP_OK);
    }

}

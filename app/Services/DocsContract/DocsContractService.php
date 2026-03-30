<?php

namespace App\Services\DocsContract;

use App\Http\Requests\DocsContract\StoreDocsContractRequest;
use App\Http\Resources\DocsContractResource;
use App\Models\DocsContract;
use App\Models\DocsContractFile;
use App\Models\DocsContractPayment;
use App\Services\File\FileStore;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;

class DocsContractService
{
    public function __construct(private FileStore $file_store_service)
    {
    }

    public function get(int $id): JsonResponse
    {
        return response()->json(new DocsContractResource(DocsContract::findOrFail($id)));
    }

    /**
     * Возвращает уникальные годы из всех контрактов (запросом к БД, без загрузки всех записей).
     */
    public function catalog($query): JsonResponse
    {
        $years = DocsContract::selectRaw('YEAR(FROM_UNIXTIME(date)) as year')
            ->distinct()
            ->orderBy('year', 'desc')
            ->pluck('year');

        return response()->json($years);
    }

    /**
     * Список контрактов с фильтрацией на уровне БД (не в PHP).
     */
    public function list($query): JsonResponse
    {
        $builder = DocsContract::with(['file', 'agent', 'department'])
            ->where('parent_id', 0)
            ->orderByDesc('id');

        $builder->when($query->agent, fn($q) => $q->where('agent_id', 'like', '%' . $query->agent . '%'))
                ->when($query->contract_id, fn($q) => $q->where('contract_id', 'like', '%' . $query->contract_id . '%'))
                ->when($query->department_id, fn($q) => $q->where('department_id', $query->department_id))
                ->when($query->date, fn($q) => $q->where('date', strtotime($query->date)))
                ->when($query->date_start, fn($q) => $q->where('date_start', strtotime($query->date_start)))
                ->when($query->date_end, fn($q) => $q->where('date_end', strtotime($query->date_end)))
                ->when($query->name, fn($q) => $q->where('name', 'like', '%' . $query->name . '%'))
                ->when($query->contragent, fn($q) => $q->where('agent_id', $query->contragent));

        // Фильтрация по году — на уровне БД
        if ($query->year) {
            $builder->whereRaw('YEAR(FROM_UNIXTIME(date)) = ?', [$query->year]);
        }

        $page     = (int) ($query->page ?? 1);
        $perPage  = 5;
        $total    = $builder->count();
        $data     = $builder->forPage($page, $perPage)->get();

        return response()->json([
            'year'  => $query->year,
            'data'  => DocsContractResource::collection($data),
            'pages' => (int) ceil($total / $perPage),
            'page'  => $page,
        ]);
    }

    public function update($query, int $id): JsonResponse
    {
        $contract               = DocsContract::findOrFail($id);
        $contract->name         = $query->name;
        $contract->agent_id     = $query->agent;
        $contract->amount       = $query->amount;
        $contract->date_start   = Carbon::parse($query->date_start)->timestamp;
        $contract->date_end     = Carbon::parse($query->date_end)->timestamp;
        $contract->date         = Carbon::parse($query->date)->timestamp;
        $contract->date_service = Carbon::parse($query->date_service)->timestamp;
        $contract->department_id = $query->department;

        if ($contract->save() && $query->file) {
            $this->storeFile($query->file, $contract->id);
        }

        return response()->json(new DocsContractResource($contract));
    }

    public function store(StoreDocsContractRequest $request): JsonResponse
    {
        $parentId = (int) ($request->id ?? 0);

        $contract              = new DocsContract();
        $contract->contract_id  = $this->generateContractId($request->date, $parentId);
        $contract->name         = $request->name;
        $contract->agent_id     = $request->agent_id;
        $contract->amount       = $request->amount;
        $contract->date_start   = strtotime($request->date_start);
        $contract->date_end     = strtotime($request->date_end);
        $contract->date         = strtotime($request->date);
        $contract->parent_id    = $parentId;
        $contract->date_service = strtotime($request->date_service);
        $contract->department_id = $request->department_id;

        if ($contract->save() && $request->file) {
            $this->storeFile($request->file, $contract->id);
        }

        return response()->json($contract, Response::HTTP_CREATED);
    }

    public function storeFile(mixed $file, int $contractId): void
    {
        $filename = $this->file_store_service->store($file, 'docs/contract');

        DocsContractFile::create([
            'name'             => $filename,
            'docs_contract_id' => $contractId,
        ]);
    }

    public function generateContractId(string $date, int $parentId): string
    {
        $year      = Carbon::parse($date)->format('Y');
        $defaultId = '01-01-' . $year;

        $latestContract = DocsContract::where('parent_id', 0)->orderByDesc('created_at')->first();

        if (!$latestContract) {
            return $defaultId;
        }

        $row    = explode('-', $latestContract->contract_id);
        $newNum = intval($row[0]) + 1;
        $prefix = str_pad($newNum, 2, '0', STR_PAD_LEFT);
        $child  = $row[1];

        if ($parentId > 0) {
            $contract = DocsContract::find($parentId);
            $latestChild = DocsContract::where('parent_id', $parentId)->orderByDesc('created_at')->first();

            $parentRow = explode('-', $contract->contract_id);
            $prefix    = $parentRow[0];

            $childNum = $latestChild
                ? intval(explode('-', $latestChild->contract_id)[1]) + (intval(explode('-', $latestChild->contract_id)[1]) < 11 ? 10 : 1)
                : intval($parentRow[1]) + (intval($parentRow[1]) < 11 ? 10 : 1);

            $child = $childNum;
        }

        return implode('-', [$prefix, $child, $year]);
    }

    public function storePayment($query): JsonResponse
    {
        DocsContractPayment::create([
            'date'             => Carbon::parse($query->date)->timestamp,
            'amount'           => $query->amount,
            'docs_contract_id' => $query->contract_id,
        ]);

        return response()->json(['message' => 'created successfully']);
    }

    public function getPayment(int $id): JsonResponse
    {
        $contract = DocsContract::findOrFail($id);
        $payments = DocsContractPayment::where('docs_contract_id', $id)->orderByDesc('date')->get();

        $totalCompleted = $payments->sum('amount');
        $totalRemaining = max(0, $contract->amount - $totalCompleted);

        return response()->json([
            'payment'             => $payments,
            'total_completed'     => $totalCompleted,
            'total_not_completed' => $totalRemaining,
        ]);
    }

    public function getAdditional(int $id): JsonResponse
    {
        $contracts = DocsContract::where('parent_id', $id)->get();

        return response()->json(DocsContractResource::collection($contracts));
    }

    public function deletePayment(int $id): JsonResponse
    {
        DocsContractPayment::findOrFail($id)->delete();

        return response()->json(['message' => 'deleted successfully']);
    }

    public function deleteAdditional(int $id): JsonResponse
    {
        $children = DocsContract::where('parent_id', $id)->get();

        foreach ($children as $child) {
            $this->deleteContractFile($child->id);
            $child->delete();
        }

        return response()->json(['message' => 'deleted successfully']);
    }

    public function delete(int $id): JsonResponse
    {
        $contract = DocsContract::findOrFail($id);

        $this->deleteContractFile($contract->id);

        DocsContract::where('parent_id', $contract->id)->each(function ($child) {
            $this->deleteContractFile($child->id);
            $child->delete();
        });

        DocsContractPayment::where('docs_contract_id', $contract->id)->delete();

        $contract->delete();

        return response()->json(['success' => true, 'message' => 'deleted successfully']);
    }

    public function agentList(): JsonResponse
    {
        return response()->json(DocsContract::select('agent_id')->distinct()->get());
    }

    private function deleteContractFile(int $contractId): void
    {
        $file = DocsContractFile::where('docs_contract_id', $contractId)->first();

        if ($file && Storage::exists('public/uploads/' . $file->name)) {
            Storage::delete('public/uploads/' . $file->name);
            $file->delete();
        }
    }
}

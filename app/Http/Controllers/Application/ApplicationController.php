<?php

namespace App\Http\Controllers\Application;

use App\Http\Controllers\Controller;
use App\Http\Resources\ApplicationResource;
use App\Models\Application;
use App\Models\ApplicationCategory;
use App\Models\Priority;
use App\Services\Application\ApplicationCreateService;
use App\Services\Application\ApplicationService;
use App\Services\Application\ApplicationUpdateService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    private ApplicationCreateService $applicationCreateService;
    private ApplicationUpdateService $applicationUpdateService;
    private ApplicationService $applicationService;

    public function __construct(ApplicationCreateService $applicationCreateService, ApplicationService $applicationService, ApplicationUpdateService $applicationUpdateService)
    {
        $this->applicationCreateService = $applicationCreateService;
        $this->applicationUpdateService = $applicationUpdateService;
        $this->applicationService = $applicationService;
    }

    public function getAll(Request $request): JsonResponse
    {
        return response()->json($this->applicationService->getCollection($request));
    }

    public function store(Request $request): JsonResponse
    {
        $result = $this->applicationCreateService->create($request);
        if ($result['success']) {
            return response()->json($result, 200);
        } else {
            return response()->json($result, 400);
        }
    }

    public function update(Request $request, $id): JsonResponse
    {
        $result = $this->applicationUpdateService->update($request, $id);
        if ($result['success']) {
            return response()->json($result, 200);
        } else {
            return response()->json($result, 400);
        }
    }

    public function getById($id): JsonResponse
    {
        $application = Application::find($id);
        return response()->json(new ApplicationResource($application));
    }

    public function delete($id): JsonResponse
    {
        $result = $this->applicationService->delete($id);
        if ($result['success']) {
            return response()->json($result, 200);
        } else {
            return response()->json($result, 400);
        }
    }

    public function category(): JsonResponse
    {
        return response()->json(ApplicationCategory::all());
    }

    public function priority(): JsonResponse
    {
        $data = Priority::select('id', 'name')->get();
        return response()->json($data);
    }
}

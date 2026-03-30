<?php

namespace App\Http\Controllers\Knowledge;

use App\Http\Controllers\Controller;
use App\Models\Knowledge;
use App\Models\KnowledgeFile;
use App\Services\Knowledge\KnowledgeMainService;
use App\Services\Knowledge\KnowledgeImageService;
use App\Services\Knowledge\KnowledgeViewerService;
use Exception;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class KnowledgeController extends Controller
{

    protected KnowledgeMainService $knowledgeService;
    protected KnowledgeImageService $knowledgeImageService;
    protected KnowledgeViewerService $knowledgeViewerService;

    public function __construct(KnowledgeMainService $knowledgeService, KnowledgeImageService $knowledgeImageService, KnowledgeViewerService $knowledgeViewerService)
    {
        $this->knowledgeService = $knowledgeService;
        $this->knowledgeImageService = $knowledgeImageService;
        $this->knowledgeViewerService = $knowledgeViewerService;
    }

    //GET ALL DOCS
    public function list(Request $request): JsonResponse
    {
        $result = ['status' => 200];

        try {
            $result['data'] = $this->knowledgeService->getAll($request);
        } catch (Exception $e) {
            $result = [
                'status' => 500,
                'error' => $e->getMessage()
            ];
        }

        return response()->json($result, $result['status']);
    }

    //GET DOCS BY ID
    public function get($id): JsonResponse
    {
        $result = ['status' => 200];

        try {
            $result['data'] = $this->knowledgeService->getById($id);
        } catch (Exception $e) {
            $result = [
                'status' => 500,
                'error' => $e->getMessage()
            ];
        }

        return response()->json($result, $result['status']);
    }

    // GET DOCS IMAGE BY ID
    public function getDocsImage($id): JsonResponse
    {
        $result = ['status' => 200];

        try {
            $result['data'] = $this->knowledgeImageService->getConvertedImage($id);
        } catch (Exception $e) {
            $result = [
                'status' => 500,
                'error' => $e->getMessage()
            ];
        }

        return response()->json($result, $result['status']);
    }

    // GET DOCS HISTORY
    public function history($id): JsonResponse
    {
        $result = ['status' => 200];

        try {
            $result['data'] = $this->knowledgeService->getHistory($id);
        } catch (Exception $e) {
            $result = [
                'status' => 500,
                'error' => $e->getMessage()
            ];
        }

        return response()->json($result, $result['status']);
    }

    public function store(Request $request): JsonResponse
    {
        $result = ['status' => 200];

        try {
            $result['data'] = $this->knowledgeService->store($request);
        } catch (Exception $e) {
            $result = [
                'status' => 500,
                'error' => $e->getMessage()
            ];
        }

        return response()->json($result, $result['status']);
    }


    // UPDATE CURRENT DOCS
    public function update(Request $request, $id): JsonResponse
    {
        $result = ['status' => 200];
        try {
            $result['data'] = $this->knowledgeService->refresh($request, $id);
        } catch (Exception $e) {
            $result = [
                'status' => 500,
                'error' => $e->getMessage()
            ];
        }

        return response()->json($result, $result['status']);
    }

    public function updateFields(Request $request, $id): bool|JsonResponse
    {

        $result = ['status' => 200];
        try {
            $result['data'] = $this->knowledgeService->updateFields($request, $id);
        } catch (Exception $e) {
            $result = [
                'status' => 500,
                'error' => $e->getMessage()
            ];
        }

        return response()->json($result, $result['status']);
    }

    /**
     * Get the resource.
     *
     * @param $id
     * @return JsonResponse
     */

    // SET EMPLOYEE WHO READ THIS DOCS
    public function storeViewer(Request $request): JsonResponse
    {
        $result = ['status' => 200];
        try {
            $result['data'] = $this->knowledgeViewerService->store($request);
        } catch (Exception $e) {
            $result = [
                'status' => 500,
                'error' => json_decode($e->getMessage())
            ];
        }

        return response()->json($result, $result['status']);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param $id
     * @return JsonResponse
     */

    //DESTROY ALL DOCS AND RELATION
    public function destroy($id)
    {
        return $this->knowledgeService->delete($id);
    }

    public function destroy_file($id)
    {
        $knowledgeFile = KnowledgeFile::find($id);
        $knowledgeId = $knowledgeFile->knowledge_id;
        $knowledgeFilesCount = KnowledgeFile::where('knowledge_id', $knowledgeId)->count();

        if($knowledgeFilesCount > 1) {
            $knowledgeFile->delete();

            $result = [
                'status' => 200,
            ];
        }else{
            $result = [
                'status' => 400,
                'error' => 'Действие запрещено'
            ];
        }
        return response()->json($result, $result['status']);

    }


    public function expired(Request $request, $id): JsonResponse
    {
        $result = ['status' => 200];
        try {
            $result['data'] = $this->knowledgeService->expired($request, $id);
        } catch (Exception $e) {
            $result = [
                'status' => 500,
                'error' => $e->getMessage()
            ];
        }

        return response()->json($result, $result['status']);
    }
}

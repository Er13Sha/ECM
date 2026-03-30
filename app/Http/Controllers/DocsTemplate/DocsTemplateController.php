<?php

namespace App\Http\Controllers\DocsTemplate;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class DocsTemplateController extends Controller
{


    private \App\Services\DocsTemplate\DocsTemplateService $service;

    public function __construct(\App\Services\DocsTemplate\DocsTemplateService $service)
    {
        $this->service = $service;
    }

    /**
     * Display a listing of the resource.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function list(Request $request): JsonResponse
    {
        return $this->service->list($request);
    }

    /**
     * Display a listing of the resource.
     *
     * @param $id
     * @return JsonResponse
     */
    public function get($id): JsonResponse
    {
      return $this->service->get($id);
    }

    /**
     * Display a listing of the resource.
     *
     * @param $id
     * @return JsonResponse
     */
    public function library($id): JsonResponse
    {
      return $this->service->history($id);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
      return $this->service->store($request);
    }


    public function uploadDoc(Request $request, $id): JsonResponse
    {
      return $this->service->upload($request, $id);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param Request $request
     * @param $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function destroy(Request $request, $id): JsonResponse
    {
      return $this->service->delete($request, $id);
    }
}

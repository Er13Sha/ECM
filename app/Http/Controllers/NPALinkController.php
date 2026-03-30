<?php

namespace App\Http\Controllers;

use App\Models\NPALink;
use App\Services\Npa\NpaCreateService;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class NPALinkController extends Controller
{
    private $npaCreateService;

    public function __construct(NpaCreateService $npaCreateService)
    {
        $this->npaCreateService = $npaCreateService;
    }

    public function store(Request $request)
    {
        $result = $this->npaCreateService->createNpa($request);

        if ($result['success']) {
            return response()->json($result, 200);
        } else {
            return response()->json($result, 400);
        }
    }

    public function list()
    {
        return response()->json(NPALink::all());
    }

    public function delete($id)
    {
        $npa = NPALink::find($id);
        $npa->delete($npa->id);
        return response()->json($npa, Response::HTTP_OK);
    }
}

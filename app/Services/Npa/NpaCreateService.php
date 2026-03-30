<?php


namespace App\Services\Npa;


use App\Repositories\Npa\NpaRepository;
use Illuminate\Support\Facades\Validator;
use Exception;

class NpaCreateService
{
    private $npaRepository;

    public function __construct(NpaRepository $npaRepository)
    {
        $this->npaRepository = $npaRepository;
    }

    public function createNpa($request)
    {
        try {
            $this->validate($request);
            $data = $this->npaRepository->create($request->only(['name', 'link']));
            return ['success' => true, 'data' => $data];
        } catch (Exception $e) {
            return ['success' => false, 'message' => $e->getMessage()];
        }
    }

    private function validate($request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'link' => 'required',
        ]);

        if ($validator->fails()) {
            abort(400, $validator->messages()->first());
        }
    }
}

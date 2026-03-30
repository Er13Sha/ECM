<?php

namespace App\Http\Controllers\Polling;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\PollingChoice;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use function response;

class PollingChoiceController extends Controller
{
    /**
     * Store a newly created resource in storage.
     *
     * @param \Illuminate\Http\Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(Request $request)
    {
        $employee = Employee::where('user_id', auth()->user()->id)->first();
        $employee_id = $employee->id;
        $oldChoice = PollingChoice::where('polling_id', $request->polling_id)->where('employee_id', $employee_id)->first();


        $attempt = 2;

        if($oldChoice && $oldChoice->attempt > 0){
            $attempt = $oldChoice->attempt - 1;
        }elseif($oldChoice && $oldChoice->attempt <= 3){
            $attempt = $oldChoice->attempt - 1;
        }
        $choice = new PollingChoice();
        $choice->employee_id = $employee_id;
        $choice->polling_id = $request->polling_id;
        $choice->select = $request->select;
        $choice->data = $request->data;
        $choice->blocked = 0;
        $choice->expiration_date = ($oldChoice && $oldChoice->attempt === 1) ? Carbon::now()->addWeeks(2)->timestamp : 0;
        $choice->attempt = $attempt;

        if($choice->save()){
            if($oldChoice) {
                $oldChoice->delete();
            }
        }
        return response()->json($choice);
    }

    public function update(Request $request)
    {
        $employee = Employee::where('user_id', auth()->user()->id)->first();
        $choice = PollingChoice::where('polling_id', $request->polling_id)->where('employee_id', $employee->id)->first();
        $choice->select = $request->select;
        $choice->blocked = ($request->select >= 60) ? 1 : 0;
        if($choice->polling_id === 36){
           $choice->blocked = ($request->select >= 80) ? 1 : 0;
        }
        $choice->save();

        return response()->json($choice);
    }

}

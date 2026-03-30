<?php

namespace App\Http\Controllers\Grading;

use App\Models\Grading;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\Employee;

class GradingController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function list()
    {
        $grading = Grading::all();

        return response()->json($grading);
    }

    public function get($id)
    {
        $grading = Grading::find($id);

        return response()->json($grading);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {

        $employee_id = Employee::where('user_id', Auth()->user()->id)->get()[0]->id;

        $grading = new Grading;

        $grading->title = $request->text;
        $grading->employee_id = $employee_id;
        $grading->save();

        return response()->json($grading);

    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Grading  $grading
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        $grading = Grading::find($id);
        $grading->text = $request->text;
        $grading->save();

        return response()->json($grading);
    }

}

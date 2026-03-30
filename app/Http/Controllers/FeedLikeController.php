<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\FeedLike;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FeedLikeController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function get(Request $request): JsonResponse
    {
        $likes = FeedLike::where('feed_id', $request->feed_id)->count();
        return response()->json(['likes' => $likes]);
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param Request $request
     * @return JsonResponse
     */


    public function store(Request $request): JsonResponse
    {
        $employee = Employee::where('user_id', auth()->user()->id)->first();

        if(!FeedLike::where('employee_id', $employee->id)->where('feed_id', $request->feed_id)->first()) {
            FeedLike::create([
                'employee_id' => $employee->id,
                'feed_id' => $request->feed_id
            ]);
        }else{
            return response()->json('also exist');
        }

        return response()->json('success');
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\FeedLike  $feedLike
     * @return \Illuminate\Http\Response
     */
    public function show(FeedLike $feedLike)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\FeedLike  $feedLike
     * @return \Illuminate\Http\Response
     */
    public function edit(FeedLike $feedLike)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param Request $request
     * @param  \App\Models\FeedLike  $feedLike
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, FeedLike $feedLike)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\FeedLike  $feedLike
     * @return \Illuminate\Http\Response
     */
    public function destroy(FeedLike $feedLike)
    {
        //
    }
}

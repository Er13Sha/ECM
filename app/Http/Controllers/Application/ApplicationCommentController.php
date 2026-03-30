<?php

namespace App\Http\Controllers\Application;

use App\Http\Controllers\Controller;
use App\Models\ApplicationComment;
use App\Models\Employee;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class ApplicationCommentController extends Controller
{
    public function get($id): JsonResponse
    {
        $comment = ApplicationComment::where('application_id', $id)->with('employee')->get();
        return response()->json($comment);
    }

    public function create(Request $request, $id): JsonResponse
    {
        $employee_id = Employee::where('user_id', Auth()->user()->id)->get()[0]->id;
        $comment = new ApplicationComment();
        $comment->comment = $request->comment;
        $comment->employee_id = $employee_id;
        $comment->application_id = $id;
        $comment->save();

        return response()->json(
            [
                'success' => 'Application updated successfully!',
            ],
            Response::HTTP_OK
        );
    }
}

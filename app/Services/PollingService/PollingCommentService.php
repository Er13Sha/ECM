<?php

namespace App\Services\PollingService;

use App\Contracts\CurrentUserContextInterface;
use App\Models\PollingComment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class PollingCommentService
{
    public function __construct(
        private CurrentUserContextInterface $currentUserContext
    ) {
    }

    public function storeComment(Request $request): JsonResponse
    {
        $employee_id = $this->currentUserContext->employeeId();
        $comment = new PollingComment();
        $comment->employee_id = $employee_id;
        $comment->polling_id = $request->polling_id;
        $comment->comment = $request->comment;
        $comment->save();

        return response()->json($comment, Response::HTTP_OK);
    }

    public function comments($id): JsonResponse
    {
        $polling = PollingComment::with('employee')->orderByDesc('created_at')->where('polling_id', $id)->get();
        return response()->json($polling);
    }

    public function commentDelete($id): JsonResponse
    {
        $employee_id = $this->currentUserContext->employeeId();
        $polling = PollingComment::where('id', $id)
            ->where('employee_id', $employee_id)
            ->delete();
        return response()->json(['deleted']);
    }

}

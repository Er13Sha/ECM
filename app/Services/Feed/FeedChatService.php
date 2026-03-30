<?php

namespace App\Services\Feed;

use App\Contracts\CurrentUserContextInterface;
use App\Events\FeedChatEvent;
use App\Http\Resources\EmployeeSimpleResource;
use App\Models\FeedChat;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Validator;

class FeedChatService
{
    public function __construct(
        private CurrentUserContextInterface $currentUserContext
    ) {
    }


    public function get($query): \Illuminate\Http\JsonResponse
    {
        $chats = FeedChat::with('employee')
            ->where('feed_id', $query->feed_id)
            ->orderBy('created_at')
            ->get();
        $result = [];
        if(count($chats) > 0){
            foreach ($chats as $chat){
                $employee = $chat->employee;
                if($employee){
                    $chat->employee = new EmployeeSimpleResource($employee);
                }
                $chat->message =  nl2br($chat->message, false);;
                $result[] = $chat;
            }
        }
        return response()->json($result);
    }

    public function send($query): \Illuminate\Http\JsonResponse
    {

        $validator = Validator::make($query->all(),
            [
                'message' => 'required',
            ],
        );

        if ($validator->fails()) {
            return response()->json($validator->messages(), Response::HTTP_EXPECTATION_FAILED);
        }

        $message = $query->message;
        $employee_id = $this->currentUserContext->employeeId();
        $feed_id = $query->feed_id;

        $chatMessage = new FeedChat();
        $chatMessage->message = $message;
        $chatMessage->employee_id = $employee_id;
        $chatMessage->feed_id = $feed_id;
        if ($chatMessage->save()) {
            event(new FeedChatEvent($chatMessage));
            Event::dispatch(new FeedChatEvent($chatMessage));
        }

        return response()->json($chatMessage->feed_id, Response::HTTP_OK);
    }

    public function delete($id): \Illuminate\Http\JsonResponse
    {
        $feedChat = FeedChat::find($id);
        $feedChat->delete($feedChat->id);

        return response()->json($feedChat, Response::HTTP_OK);
    }

}

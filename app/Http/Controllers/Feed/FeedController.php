<?php

namespace App\Http\Controllers\Feed;

use App\Http\Controllers\Controller;
use App\Http\Requests\Feed\StoreFeedRequest;
use App\Http\Requests\Feed\UpdateFeedRequest;
use App\Http\Resources\FeedResource;
use App\Models\Feed;
use App\Models\FeedCategory;
use App\Services\Feed\FeedChatService;
use App\Services\Feed\FeedService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use function response;

class FeedController extends Controller
{

    private FeedChatService $service;
    private FeedService $feed_service;

    public function __construct(FeedChatService $service, FeedService $feed_service)
    {
        $this->service = $service;
        $this->feed_service = $feed_service;
    }

    /**
     * Display a listing of the resource.
     *
     * @param $id
     * @return JsonResponse
     */

    public function get($id): JsonResponse
    {
        return $this->feed_service->get($id);
    }

    public function list(Request $request)
    {
        return $this->feed_service->list($request);
    }

    public function category(): JsonResponse
    {
        return response()->json(FeedCategory::all());
    }

    public function all(Request $request): JsonResponse
    {
        return $this->feed_service->liveFeed($request);
    }

    public function store(StoreFeedRequest $request): JsonResponse
    {
        return $this->feed_service->store($request);
    }

    public function update(UpdateFeedRequest $request, $id): JsonResponse
    {
        return $this->feed_service->update($id, $request);
    }

    public function deleteBanner($id): JsonResponse
    {
        return $this->feed_service->deleteBanner($id);
    }

    public function deleteFile(Request $request, $id): JsonResponse
    {
        return $this->feed_service->deleteFile($request, $id);
    }

    public function last(): JsonResponse
    {
        return $this->feed_service->last();
    }

    public function sendMessage(Request $request): JsonResponse
    {
        return $this->service->send($request);
    }

    public function deleteMessage($id): JsonResponse
    {
        return $this->service->delete($id);
    }

    public function getMessage(Request $request): JsonResponse
    {
        return $this->service->get($request);
    }

    public function destroy($id): JsonResponse
    {
        Feed::findOrFail($id)->delete();

        return response()->json(['success' => 'feed deleted successfully!']);
    }
}

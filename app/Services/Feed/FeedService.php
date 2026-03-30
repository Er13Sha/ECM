<?php

namespace App\Services\Feed;

use App\Contracts\CurrentUserContextInterface;
use App\Http\Requests\Feed\StoreFeedRequest;
use App\Http\Requests\Feed\UpdateFeedRequest;
use App\Http\Resources\EmployeeSimpleResource;
use App\Http\Resources\FeedFileResource;
use App\Http\Resources\FeedResource;
use App\Models\Feed;
use App\Models\FeedFile;
use App\Models\FeedLike;
use App\Services\File\FileStore;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class FeedService
{
    public function __construct(
        private FileStore $file_store_service,
        private CurrentUserContextInterface $currentUserContext
    ) {
    }

    public function liveFeed($query): JsonResponse
    {
        $employeeId = $this->currentUserContext->employeeId();

        $feeds = Feed::select(
            'id', 'feed_category_id', 'title', 'text', 'background',
            'chat', 'image', 'imageFull', 'imageBack', 'imagePortrait',
            'created_at', 'employee_id'
        )
            ->where('publish', 1)
            ->orderByDesc('created_at')
            ->with(['feed_employee', 'feed_category', 'files'])
            ->withCount(['chats', 'likes'])
            ->paginate(10);

        // Загружаем все лайки текущего сотрудника одним запросом (fix N+1)
        $likedFeedIds = FeedLike::where('employee_id', $employeeId)
            ->whereIn('feed_id', $feeds->pluck('id'))
            ->pluck('feed_id')
            ->flip();

        $collection = collect();
        $dates      = [];

        foreach ($feeds as $item) {
            $date     = Carbon::parse($item->created_at)->format('Y-m-d H:i');
            $dates[]  = $date;
            $image    = $this->resolveImage($item->image);

            $collection->push([
                'employee_id'   => $item->employee_id,
                'type'          => $this->resolveType($item->feed_category_id),
                'id'            => $item->id,
                'category_id'   => $item->feed_category?->id ?? 6,
                'title'         => $item->feed_category?->name ?? '',
                'text'          => $item->text,
                'date'          => $date,
                'imageFull'     => $item->imageFull,
                'imageBack'     => $item->imageBack,
                'imagePortrait' => $item->imagePortrait,
                'chat'          => $item->chat,
                'image'         => $image,
                'background'    => $item->imageBack ? $image : $item->background,
                'files'         => FeedFileResource::collection($item->files),
                'employee'      => $item->feed_employee ? new EmployeeSimpleResource($item->feed_employee) : '',
                'likes'         => $item->likes_count,
                'messages'      => $item->chats_count,
                'liked'         => isset($likedFeedIds[$item->id]) ? 1 : 0,
            ]);
        }

        $sorted    = $collection->sortByDesc('date');
        $dates     = array_unique($dates);
        $groupedByDate = [];

        foreach ($dates as $date) {
            $groupedByDate[] = [
                'date'  => $date,
                'items' => $sorted->filter(fn($item) => $item['date'] === $date)->values()->all(),
            ];
        }

        return response()->json([
            'data'  => $groupedByDate,
            'total' => $feeds->total(),
            'count' => 10,
        ]);
    }

    public function get($id): JsonResponse
    {
        $feed = Feed::with(['files', 'feed_category', 'feed_employee'])->find($id);

        if ($feed) {
            $feed->setAttribute('resolved_image', $this->resolveImage($feed->image));
        }

        return response()->json(new FeedResource($feed));
    }

    public function list($query): JsonResponse
    {
        $feeds = Feed::with(['files', 'feed_category', 'feed_employee'])
            ->orderByDesc('created_at')
            ->paginate(10);

        $feeds->getCollection()->transform(function ($feed) {
            $feed->setAttribute('resolved_image', $this->resolveImage($feed->image));

            return $feed;
        });

        return FeedResource::collection($feeds)->response();
    }

    public function store(StoreFeedRequest $request): JsonResponse
    {
        $feed                  = new Feed();
        $feed->feed_category_id = $request->category_id;
        $feed->text            = $request->text;
        $feed->title           = $request->title ?? '';
        $feed->publish         = $this->toBool($request->publish);
        $feed->chat            = $this->toBool($request->chat);
        $feed->imageFull       = $this->toBool($request->imageFull);
        $feed->imageBack       = $this->toBool($request->imageBack);
        $feed->imagePortrait   = $this->toBool($request->imagePortrait);
        $feed->user            = $this->currentUserContext->userId();

        if ($request->file('image')) {
            $feed->image = $this->file_store_service->store($request->file('image'), 'news');
        }

        if ($feed->save() && $request->file('files')) {
            foreach ($request->file('files') as $f) {
                FeedFile::create([
                    'feed_id' => $feed->id,
                    'path'    => $this->file_store_service->store($f, 'news'),
                ]);
            }
        }

        return response()->json($feed);
    }

    public function update(int $id, UpdateFeedRequest $request): JsonResponse
    {
        $feed                  = Feed::findOrFail($id);
        $feed->feed_category_id = $request->category_id;
        $feed->text            = $request->text;
        $feed->title           = $request->title;
        $feed->employee_id     = $request->employee_id;
        $feed->user            = $this->currentUserContext->userId();
        $feed->publish         = $this->toBool($request->publish);
        $feed->chat            = $this->toBool($request->chat);
        $feed->imageFull       = $this->toBool($request->imageFull);
        $feed->imageBack       = $this->toBool($request->imageBack);
        $feed->imagePortrait   = $this->toBool($request->imagePortrait);

        if ($request->file('image')) {
            $feed->image = $this->file_store_service->store($request->file('image'), 'news');
        }

        if ($feed->save() && $request->file('files')) {
            foreach ($request->file('files') as $f) {
                FeedFile::create([
                    'feed_id' => $feed->id,
                    'path'    => $this->file_store_service->store($f, 'news'),
                ]);
            }
        }

        return response()->json($feed);
    }

    public function last(): JsonResponse
    {
        $feed = Feed::select('created_at')
            ->whereDate('created_at', Carbon::today())
            ->orderByDesc('created_at')
            ->get();

        return response()->json($feed);
    }

    public function deleteBanner(int $id): JsonResponse
    {
        $feed = Feed::findOrFail($id);

        if (Storage::exists('public/uploads/' . $feed->image)) {
            Storage::delete('public/uploads/' . $feed->image);
        }

        $feed->image = '';
        $feed->save();

        return response()->json($feed);
    }

    public function deleteFile($query, int $id): JsonResponse
    {
        $file = FeedFile::find($query->file_id);

        if ($file) {
            if (Storage::exists('public/uploads/' . $file->path)) {
                Storage::delete('public/uploads/' . $file->path);
            }
            $file->delete();
        }

        return response()->json($file);
    }

    private function resolveType(int $categoryId): string
    {
        return match ($categoryId) {
            3       => 'birthday',
            6       => 'news',
            1       => 'notification',
            default => 'feed',
        };
    }

    private function resolveImage(?string $image): string
    {
        if (!$image) {
            return '';
        }

        $path = public_path('storage/uploads/' . $image);
        if (file_exists($path)) {
            return config('app.url') . '/storage/uploads/' . $image;
        }

        return $image;
    }

    private function toBool(mixed $value): int
    {
        return ($value === true || $value === 'true' || $value === 1) ? 1 : 0;
    }
}

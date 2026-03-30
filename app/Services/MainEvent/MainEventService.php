<?php

namespace App\Services\MainEvent;

use App\Contracts\CurrentUserContextInterface;
use App\Contracts\MailerInterface;
use App\Http\Resources\MainEventFileResource;
use App\Models\Employee;
use App\Models\MainEvent;
use App\Models\MainEventEmployee;
use App\Models\MainEventFile;
use App\Models\MainEventStatus;
use App\Services\File\FileStore;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class MainEventService
{
    public function __construct(
        public FileStore $file_store_service,
        private MailerInterface $mailer,
        private CurrentUserContextInterface $currentUserContext
    ) {
    }

    public function statuses(): JsonResponse
    {
        return response()->json(MainEventStatus::all());
    }

    public function allEvents(): JsonResponse
    {
        $events = MainEvent::with(['employees.employee'])
            ->get()
            ->map(fn($item) => [
                'date'      => Carbon::parse($item->datetime)->format('Y-m-d') . ' ' . Carbon::parse($item->time)->format('H:i'),
                'title'     => $item->title,
                'employees' => $item->employees,
            ]);

        return response()->json($events);
    }

    public function getEvents($query): JsonResponse
    {
        $employeeId = (int) $query->id;

        // Фильтрация по сотруднику на уровне БД через whereHas
        $events = MainEvent::with(['employees.employee'])
            ->whereHas('employees', fn($q) => $q->where('employee_id', $employeeId))
            ->get()
            ->map(fn($item) => [
                'date'  => Carbon::parse($item->datetime)->format('Y-m-d') . ' ' . Carbon::parse($item->time)->format('H:i'),
                'title' => $item->title,
            ]);

        return response()->json($events);
    }

    public function getEventsEmployee($query): JsonResponse
    {
        $employeeId = (int) $query->id;
        $date       = strtotime(Carbon::parse($query->date)->format('Y-m-d'));

        $mainEvents = MainEvent::with(['employees.employee'])
            ->where('datetime', $date)
            ->where('title', $query->title)
            ->get();

        $events = [];

        foreach ($mainEvents as $item) {
            $employeeIds = $item->employees->pluck('employee_id')->filter()->all();

            if (!in_array($employeeId, $employeeIds)) {
                continue;
            }

            $events[] = [
                'id'          => $item->id,
                'date'        => Carbon::parse($item->datetime)->format('Y-m-d'),
                'time'        => $item->time,
                'title'       => $item->title,
                'text'        => $item->text,
                'employee_id' => $item->employee_id,
                'employees'   => $item->employees->pluck('employee')->filter()->values(),
                'files'       => $this->getFilesForEvent($item->id),
            ];
        }

        return response()->json($events);
    }

    public function allEventsEmployee($query): JsonResponse
    {
        $employeeId = $this->currentUserContext->employeeId();
        $date       = strtotime(Carbon::parse($query->date)->format('Y-m-d'));

        $mainEvents = MainEvent::with(['employees.employee'])
            ->where('datetime', $date)
            ->where('title', $query->title)
            ->get();

        $events = [];

        foreach ($mainEvents as $item) {
            $employeeIds = $item->employees->pluck('employee_id')->filter()->all();

            $events[] = [
                'id'          => $item->id,
                'date'        => Carbon::parse($item->datetime)->format('Y-m-d'),
                'time'        => $item->time,
                'employee_id' => $item->employee_id,
                'title'       => $item->title,
                'text'        => $item->text,
                'employees'   => $item->employees->pluck('employee')->filter()->values(),
                'files'       => in_array($employeeId, $employeeIds)
                    ? $this->getFilesForEvent($item->id)
                    : [],
            ];
        }

        return response()->json($events);
    }

    public function store($query): JsonResponse
    {
        $validator = Validator::make($query->all(), [
            'dates'    => 'required',
            'status'   => 'required',
            'employee' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->messages(), Response::HTTP_EXPECTATION_FAILED);
        }

        $employee  = $this->currentUserContext->employee();
        $dates     = explode(',', $query->dates);
        $employees = explode(',', $query->employee);
        $eventIds  = [];
        $lastEvent = null;

        foreach ($dates as $date) {
            $datetime = Carbon::parse($date)->format('Y-m-d');

            $event              = new MainEvent();
            $event->title       = $query->status;
            $event->text        = $query->text;
            $event->datetime    = strtotime($datetime);
            $event->time        = $query->time;
            $event->date        = $datetime;
            $event->employee_id = $employee->id;

            if ($event->save()) {
                $eventIds[] = $event->id;
                $lastEvent  = $event;

                foreach ($employees as $employeeId) {
                    $this->storeEventEmployee($employeeId, $event->id);
                }
            }
        }

        if ($query->file('files')) {
            foreach ($query->file('files') as $file) {
                $this->storeFile($file, $eventIds);
            }
        }

        if ($lastEvent) {
            $this->sendEventMail(['event' => $lastEvent, 'employees' => $employees]);
        }

        return response()->json(['message' => 'created successfully'], Response::HTTP_CREATED);
    }

    public function storeFile(mixed $file, array $eventIds): void
    {
        $filename = $this->file_store_service->store($file, 'events');

        MainEventFile::create([
            'event_ids' => json_encode($eventIds),
            'file'      => $filename,
        ]);
    }

    public function storeEventEmployee(mixed $employeeId, int $eventId): void
    {
        MainEventEmployee::create([
            'event_id'    => $eventId,
            'employee_id' => $employeeId,
        ]);
    }

    public function sendEventMail(array $data): void
    {
        if (empty($data['employees'])) {
            return;
        }

        $title = $data['event']['title'];
        $body  = "Уведомление о событии \n Дата и время: "
            . $data['event']['date'] . ' ' . $data['event']['time']
            . " \n " . $data['event']['text'];

        $emails = Employee::query()
            ->whereIn('id', $data['employees'])
            ->whereNotNull('email')
            ->pluck('email');

        foreach ($emails as $email) {
            $this->mailer->sendRaw($email, $title, $body);
        }
    }

    public function deleteEventsEmployee(int $id): JsonResponse
    {
        $event = MainEvent::findOrFail($id);

        MainEventEmployee::where('event_id', $event->id)->delete();

        // Загружаем только файлы, связанные с этим событием (через whereJsonContains)
        MainEventFile::whereJsonContains('event_ids', $event->id)
            ->each(function (MainEventFile $file) {
                if (Storage::exists('public/uploads/' . $file->file)) {
                    Storage::delete('public/uploads/' . $file->file);
                }
                $file->delete();
            });

        $event->delete();

        return response()->json(['success' => 'event deleted successfully!']);
    }

    public function update($query, int $id): JsonResponse
    {
        $event        = MainEvent::with('employees')->findOrFail($id);
        $event->title = $query->status;
        $event->text  = $query->text;
        $event->time  = $query->time;

        $employees = $query->employee ?? [];

        if ($event->save() && count($employees) > 0) {
            MainEventEmployee::where('event_id', $event->id)->delete();

            foreach ($employees as $employeeId) {
                $this->storeEventEmployee($employeeId, $event->id);
            }
        }

        $this->sendEventMail(['event' => $event, 'employees' => $employees]);

        return response()->json($event);
    }

    public function get(int $id): JsonResponse
    {
        $event = MainEvent::with('employees')->findOrFail($id);

        return response()->json([
            'event'     => $event,
            'employees' => $event->employees->pluck('employee_id')->all(),
        ]);
    }

    /**
     * Загружает файлы конкретного события через запрос к БД.
     */
    private function getFilesForEvent(int $eventId): mixed
    {
        $files = MainEventFile::whereJsonContains('event_ids', $eventId)->get();

        return $files->isEmpty() ? [] : MainEventFileResource::collection($files);
    }
}

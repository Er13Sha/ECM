<?php

namespace App\Services\PollingService;

use App\Contracts\CurrentUserContextInterface;
use App\Contracts\NotificationServiceInterface;
use App\Http\Resources\PollingResource;
use App\Models\Polling;
use App\Models\PollingChoice;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class PollingService
{
    public function __construct(
        private NotificationServiceInterface $notificationService,
        private CurrentUserContextInterface $currentUserContext
    ) {
    }

    public function data($polling, $request)
    {
        if(isset($request->status)){
            if ($request->status === true) {
                $publish = 1;
            }else{
                $publish = 0;
            }
            $polling->status = $publish;
        }

        if(isset($request->title)) {
            $polling->title = $request->title;
        }
        if(isset($request->description)) {
            $polling->description = $request->description;
        }
        if(isset($request->type)) {
            $polling->type = $request->type;
        }
        if(isset($request->randomize)) {
            $polling->randomize = $request->randomize;
        }
        if(isset($request->quantity)) {
            $polling->quantity = $request->quantity;
        }
        if ($request->options) {
            $polling->options = json_encode($request->options);
        }

        if(isset($request->department_id)) {
            $polling->department_id = $request->department_id;
        }

        if ($polling->save()) {
            $notification_data = [
                'description' => 'Просим пройти ' . $polling->type,
                'type' => 'polling',
                'data' => json_encode(['id' => $polling->id, 'subtitle' => $polling->type]),
                'employee_id' => null
            ];
            $this->notificationService->store($notification_data);
        }

    }

    public function choiceCount($id): JsonResponse
    {
        $polling = Polling::find($id);
        $total = PollingChoice::where('polling_id', $id)->count();
        $choices = [];
        $types = [];

        if ($polling) {
            foreach (json_decode($polling->options) as $option) {
                if(isset($option->type)) {
                    $types[] = $option->type;
                }
            }

            for ($i = 0; $i < count($types); $i++) {
                $count = PollingChoice::where('polling_id', $id)->where('select', $types[$i])->count();
                $percent = ((int)$count / (int)$total) * 100;
                $choices[] = [
                    'type' => $types[$i],
                    'count' => $percent,
                ];
            }
        }

        return response()->json($choices);
    }

    public function list(): JsonResponse
    {
        $polling = Polling::orderByDesc('created_at')->where('status', 1)->paginate(10);
        return response()->json($polling);
    }

    public function get($id): JsonResponse
    {
        $employeeId = $this->currentUserContext->employeeId();
        $polling = Polling::with(['pollingChoices.employee', 'pollingChoices.employee.department'])->find($id);
        $selectedChoice = $polling?->pollingChoices->firstWhere('employee_id', $employeeId);
        $polling?->setAttribute('selected', (bool) $selectedChoice);
        $polling?->setAttribute('choices', $selectedChoice);
        $polling?->setAttribute('current_employee_id', $employeeId);
        $polling?->setAttribute('result_choices', $polling?->pollingChoices ?? collect());
        return response()->json(new PollingResource($polling));
    }

    public function last(): JsonResponse
    {
        $from = Carbon::now()->format('Y') . '-' . Carbon::now()->startOfDay()->format('m-d H:i');
        $to = Carbon::now()->format('Y') . '-' . Carbon::now()->endOfDay()->format('m-d H:i');

        $polling = Polling::select('created_at')->whereBetween('created_at', [$from, $to])->orderByDesc('created_at')->get();
        return response()->json($polling);
    }

    public function store(Request $request): JsonResponse
    {
        $polling = new Polling();
        $this->data($polling, $request);

        return response()->json('created');
    }

    public function update(Request $request, $id): JsonResponse
    {
        $polling = Polling::find($id);
        $this->data($polling, $request);

        return response()->json('updated');
    }

    public function destroy($id): JsonResponse
    {
        $polling = Polling::find($id);
        $polling->delete($polling->id);

        return response()->json(['message' => 'success'], Response::HTTP_OK);
    }

}

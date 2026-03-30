<?php

namespace App\Http\Controllers;

use App\Http\Resources\BookingResource;
use App\Models\Booking;
use App\Models\Employee;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class BookingController extends Controller
{

    public function storeConference(Request $request): \Illuminate\Http\JsonResponse
    {


        $validator = Validator::make($request->all(),
            [
                'date' => 'required',
                'start' => 'required',
            ]
        );

        if ($validator->fails()) {
            return response()->json(
                $validator->messages(),
                Response::HTTP_EXPECTATION_FAILED
            );
        }


        $time_start = Carbon::parse($request->date . ' ' . $request->start)->format('Y-m-d H:i');
        $time_end = Carbon::parse($request->date . ' ' . $request->end)->subMinute()->format('Y-m-d H:i');
        $date = strtotime(Carbon::parse($request->date)->format('Y-m-d'));
        $findDate = Booking::where('date', $date)->where('room', $request->room)->get();

        $collect = collect();
        foreach ($findDate as $item) {
            $itemStart = $item->time_start;
            $itemEnd = Carbon::parse($item->time_end)->subMinute()->timestamp;

            $searchStart = strtotime($time_start);
            $searchEnd = strtotime($time_end);

            if (
                ($itemStart >= $searchStart && $itemStart <= $searchEnd) || // Начало элемента внутри поискового интервала
                ($itemEnd >= $searchStart && $itemEnd <= $searchEnd) || // Конец элемента внутри поискового интервала
                ($searchStart >= $itemStart && $searchStart <= $itemEnd) || // Начало поискового интервала внутри элемента
                ($searchEnd >= $itemStart && $searchEnd <= $itemEnd) // Конец поискового интервала внутри элемента
            ) {
                $collect->push($item);
            }
        }

        $sorted = $collect->sortByDesc(function ($card) {
            return $card['time_start'];
        });

        if (count($sorted) > 0) {
            $result = [['Конференц-зал уже забронирован']];
            return response()->json($result, Response::HTTP_EXPECTATION_FAILED);
        }

        $time_end = NULL;
        if ($request->end) {
            $time_end = Carbon::parse($request->date)->format('Y-m-d') . ' ' . Carbon::parse($request->end)->format('H:i');
        }
        $employee = Employee::where('user_id', auth()->user()->id)->first();
        $booking = new Booking();
        $booking->time_start = strtotime(Carbon::parse($request->date)->format('Y-m-d') . ' ' . Carbon::parse($request->start)->format('H:i'));
        $booking->time_end = strtotime($time_end);
        $booking->date = strtotime(Carbon::parse($request->date)->format('Y-m-d'));
        $booking->employee_id = $employee->id;
        $booking->department_id = $request->department_id ? $request->department_id : $employee->department_id;
        $booking->type = 'conference';
        $booking->room = $request->room;
        $booking->save();


        return response()->json($booking);
    }

    public function getTodayConference(): \Illuminate\Http\JsonResponse
    {
        $today = Carbon::today()->timestamp;
        $now = Carbon::now()->format('Y-m-d H:i');
        $booking = Booking::with('employee')
            ->where('type', 'conference')
            ->where('date', '>=', $today)
            ->orderBy('date')
            ->orderBy('time_start')
            ->get();

        return response()->json(BookingResource::collection($booking), Response::HTTP_OK);
    }


    public function getLastTodayConference(): \Illuminate\Http\JsonResponse
    {
        $today = Carbon::now()->format('Y-m-d');
        $now = Carbon::now()->format('Y-m-d H:i');
        $booking = Booking::with(['employee', 'department'])
            ->where('type', 'conference')
            ->where('date', strtotime($today))
            ->orderBy('time_start')
            ->first();

        $result = [];

        if($booking){
            $result = new BookingResource($booking);
        }

        return response()->json($result, Response::HTTP_OK);
    }

    public function deleteConference($id)
    {
        $booking = Booking::find($id);
        $booking->delete();

        $result = ['message' => 'deleted successfully!'];

        return response()->json($result, Response::HTTP_OK);
    }
}

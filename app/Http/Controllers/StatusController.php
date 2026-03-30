<?php

namespace App\Http\Controllers;

use App\Models\Status;

class StatusController extends Controller
{
    public function all()
    {
        $statuses = Status::all();
        return response()->json($statuses);
    }
}

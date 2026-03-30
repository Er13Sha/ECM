<?php

namespace App\Http\Controllers;

use App\Models\Profession;

class ProfessionController extends Controller
{
    public function all()
    {
        $profession = Profession::all();
        return response()->json($profession);
    }
}

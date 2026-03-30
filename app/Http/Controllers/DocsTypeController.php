<?php

namespace App\Http\Controllers;

use App\Models\DocsType;
use Illuminate\Http\Request;

class DocsTypeController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function all()
    {
        return DocsType::orderBy('name')->get();
    }

}

<?php

namespace App\Http\Controllers;

use App\Models\DocsAgency;
use Illuminate\Http\Request;

class DocsAgencyController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function all()
    {
        return DocsAgency::all();
    }

}

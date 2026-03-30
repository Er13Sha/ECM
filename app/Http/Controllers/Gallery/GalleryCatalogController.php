<?php

namespace App\Http\Controllers\Gallery;

use App\Http\Controllers\Controller;
use App\Models\GalleryCatalog;
use Illuminate\Http\Request;
use function response;

class GalleryCatalogController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function all()
    {
        $catalog = GalleryCatalog::all();
        return response()->json($catalog);
    }


    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(Request $request)
    {
        $catalog = new GalleryCatalog;
        $catalog->name = $request->catalog;

        $catalog->save();

        return response()->json($catalog);
    }

}

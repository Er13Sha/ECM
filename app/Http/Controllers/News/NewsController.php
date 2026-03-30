<?php

namespace App\Http\Controllers\News;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\Gallery;
use App\Models\News;
use App\Models\NewsFile;
use App\Models\NewsViewer;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use function config;
use function public_path;
use function request;
use function response;

class NewsController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\JsonResponse
     */

    public function all()
    {
        $news = News::orderBy('created_at','desc')->get();
        return response()->json($news);
    }

    public function list()
    {
        $news = News::where('publish', 1)->get();
        return response()->json($news);
    }

    public function get($id)
    {
        $news = News::find($id);
        return response()->json($news);
    }

    public function update(Request $request, $id)
    {
        $filename = '';
        if(request('file')) {
            $f = request('file');
            $original_name = time() . '_' . $f->getClientOriginalName();
            $filename = config('app.url').'/storage/uploads/news/' . $original_name;
            $f->move(public_path('storage/uploads/news'), $original_name);
        }

        $news = News::find($id);

        if($request->publish === 'true'){
            $publish = 1;
        }else{
            $publish = 0;
        }

        $news->publish = $publish;
        $news->title = $request->title;
        $news->text = $request->text;
        if($filename !== '') {
            $news->image = $filename;
        }
        $news->save();

        return response()->json($news);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        if($request->publish === 'true' || $request->publish === true || $request->publish === 1){
            $publish = 1;
        }else{
            $publish = 0;
        }

        $news = new News();
        $news->title = $request->title;
        $news->text = $request->text;
        $news->publish = $publish;

        if($news->save()){
            if(request('files')) {
                foreach ($request->file('files') as $key => $f) {
                    $original_name = time() . '_' . $f->getClientOriginalName();
                    $filename = 'news/' . $original_name;
                    $f->move(public_path('storage/uploads/news'), $original_name);
                    $file = new NewsFile;
                    $file->news_id = $news->id;
                    $file->file = $filename;
                    $file->save();
                }
            }
        }

        return response()->json($news);
    }

    public function storeViewer(Request $request): \Illuminate\Http\JsonResponse
    {
        $employee_id = Employee::where('user_id', Auth()->user()->id)->get()[0]->id;
        $viewer = NewsViewer::where('employee_id', $employee_id)->where('news_id', $request->id);
        $viewed = false;
        if($viewer->count() >0 ){
            $viewed = true;
        }

        if(!$viewed) {
            $viewer = new NewsViewer;
            $viewer->news_id = $request->id;
            $viewer->employee_id = Employee::where('user_id', Auth()->user()->id)->get()[0]->id;
            $viewer->save();
            $result = ['created successfully!'];
        }else{
            $result = ['also exist!'];
        }

        return response()->json($result, Response::HTTP_OK);
    }

}

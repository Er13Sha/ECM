<?php

namespace App\Http\Controllers\Gallery;

use App\Http\Controllers\Controller;
use App\Http\Resources\GalleryResource;
use App\Models\Gallery;
use App\Models\GalleryCatalog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;
use Image;
use function config;
use function public_path;
use function response;

class GalleryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return JsonResponse
     */
    public function get($id)
    {
        $gallery = Gallery::where('gallery_catalog_id', $id)->get();
        $catalog = GalleryCatalog::find($id);
        $user = auth()->user();

        if($catalog->active === 1 || $user->can('create_gallery')) {
            return response()->json([
                'gallery' => GalleryResource::collection($gallery),
                'catalog' => $catalog
            ]);
        }
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        foreach ($request->file('files') as $key => $f) {
            $mime = $f->getMimeType();
            $original_name = time() . '_' . $f->getClientOriginalName();
            $destinationPath = public_path('storage/uploads/gallery/');
            $filename = 'gallery/' . $original_name;

            if (str_starts_with($mime, 'image/')) {
                // Обработка изображения
                $img = Image::make($f->path());
                $img->orientate();
                $img->resize(1920, 1080, function ($const) {
                    $const->aspectRatio();
                })->save($destinationPath . $original_name);
            } elseif ($mime === 'video/mp4') {
                // Просто сохраняем видеофайл
                $f->move($destinationPath, $original_name);
            } else {
                // Пропускаем неподдерживаемые типы
                continue;
            }

            // Сохраняем в базу
            $file = new Gallery;
            $file->gallery_catalog_id = $request->catalog;
            $file->file = $filename;
            $file->save();
        }

        return response()->json(
            [
                'success' => 'New application file created successfully!',
            ],
            Response::HTTP_CREATED
        );
    }


    public function destroy($id)
    {
        $item = Gallery::find($id);

        $item->delete($item->id);
        if (Storage::exists('public/uploads/' . $item->file)) {
            Storage::delete('public/uploads/' . $item->file);
        }

        return response()->json([
            'success' => 'Gallery file deleted successfully!',
        ], 200);
    }
}

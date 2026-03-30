<?php

namespace App\Services\Knowledge;

use App\Http\Resources\EmployeeSimpleResource;
use App\Models\KnowledgeDynamicFile;
use App\Models\KnowledgeFile;
use App\Models\KnowledgeViewer;
use App\Repositories\EmployeeRepository;
use App\Repositories\Knowledge\KnowledgeRepository;
use Illuminate\Support\Facades\Storage;
use Imagick;

class KnowledgeImageService
{

    public function convertPDFtoJPG($data)
    {
        $path = 'storage/uploads/' . $data['file'];
        $imagick = new Imagick();
        $imagick->setResolution(144, 144);
        $imagick->SetColorspace(2);
        $imagick->readImage(public_path($path));
        $imagick->setImageFormat("jpg");

        if (Storage::disk('public')->makeDirectory('/uploads/docs/image/regulation/' . $data['id'])) {
            $saveImagePath = storage_path('app/public/uploads/docs/image/regulation/' . $data['id'] . '/' . $data['id'] . '_converted.jpg');
            $imagick->writeImages($saveImagePath, true);
        }
    }

    public function getConvertedImage($knowledgeId)
    {

        $knowledge = app(KnowledgeRepository::class)->getKnowledgeById($knowledgeId);
        $knowledgeFile = KnowledgeFile::where('knowledge_id', $knowledgeId)->orderByDesc('created_at')->with('employee')->first();
        $file_url2 = 'uploads/docs/image/regulation/' . $knowledgeFile->id;
        $storage = Storage::disk('public')->allFiles($file_url2);

        $urls = [];
        foreach ($storage as $key => $item) {
            $name = substr($item, strrpos($item, '/') + 1);
            $urls[] = [
                'key' => preg_replace('/[^\p{L}\p{N}\s]/u', '', substr($name, -6, 2)),
                'data' => '/storage/uploads/docs/image/regulation/' . $knowledgeFile->id . '/' . $name
            ];
        }
        $array = json_decode(json_encode($urls), true);
        sort($array);

        $employee = new EmployeeSimpleResource(app(EmployeeRepository::class)->getCurrentEmployee());
        $viewed = false;

        if ($employee) {
            $viewer = KnowledgeViewer::where('employee_id', $employee->id)->where('knowledge_id', $knowledgeId);
            if ($viewer->count() > 0) {
                $viewed = true;
            }
        }

        $dynamic_file = KnowledgeDynamicFile::where('knowledge_id', $knowledgeId)->orderByDesc('id')->first();

        if ($dynamic_file) {
            $dynamic_file = '/storage/uploads/' . $dynamic_file->file;
        }

        return [
            'viewed' => $viewed,
            'docs' => $knowledge,
            'dynamic_file' => $dynamic_file,
            'path' => $array,
            'name' => $knowledge->name
        ];
    }

    public function delete($knowledgeId)
    {
        $knowledgeFile = KnowledgeFile::where('knowledge_id', $knowledgeId)->get();
        if ($knowledgeFile->count() > 0) {
            foreach ($knowledgeFile as $item) {
                if (Storage::exists('public/uploads/' . $item->file)) {
                    Storage::delete('public/uploads/' . $item->file);
                    Storage::deleteDirectory('public/uploads/docs/image/regulation/' . $item->id);
                }
                KnowledgeFile::find($item->id)->delete($item->id);
            }
        }
    }
}

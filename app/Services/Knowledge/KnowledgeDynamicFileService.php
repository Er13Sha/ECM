<?php

namespace App\Services\Knowledge;

use App\Models\KnowledgeDynamicFile;
use App\Services\File\FileStore;
use Illuminate\Support\Facades\Storage;

class KnowledgeDynamicFileService
{
    protected FileStore $fileStore;

    public function __construct(FileStore $fileStore)
    {
        $this->fileStore = $fileStore;
    }

    public function store($file, $docsID, $docsFileID)
    {
        $filename = $this->fileStore->store($file, 'docs/dynamic/regulation');
        $docsDynamic = new KnowledgeDynamicFile();
        $docsDynamic->file = $filename;
        $docsDynamic->knowledge_id = $docsID;
        $docsDynamic->knowledge_file_id = $docsFileID;
        $docsDynamic->save();
    }

    public function delete($knowledgeId)
    {
        $knowledgeDynamicFile = KnowledgeDynamicFile::where('knowledge_id', $knowledgeId)->get();
        if ($knowledgeDynamicFile->count() > 0) {
            foreach ($knowledgeDynamicFile as $item) {
                if (Storage::exists('public/uploads/' . $item->file)) {
                    Storage::delete('public/uploads/' . $item->file);
                    Storage::deleteDirectory('public/uploads/docs/dynamic/regulation' . $item->id);
                }
                KnowledgeDynamicFile::find($item->id)->delete($item->id);
            }
        }
    }

}

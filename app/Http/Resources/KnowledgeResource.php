<?php

namespace App\Http\Resources;

use App\Models\KnowledgeFile;
use App\Models\DocsType;
use Carbon\Carbon;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

class KnowledgeResource extends JsonResource
{
    public function toArray($request)
    {

        $viewers = KnowledgeViewerResource::collection($this->viewer);
        $employees = [];
        foreach ($viewers as $viewer){
            $employees[] = new EmployeeSimpleResource($viewer->employee);
        }
        return [
            'id' => $this->id,
            'name' => $this->name,
            'file_type' => ($this->type) ? [
                'id' => $this->type->id,
                'name' => $this->type->name,
                'position' => $this->type->position,
            ] : '',
            'date' => Carbon::parse($this->created_at)->format('Y-m-d h:i'),
            'viewers' => $employees,
            'file' => KnowledgeFileResource::collection($this->file),
            'expired' => $this->expired === 1,
        ];
    }
}

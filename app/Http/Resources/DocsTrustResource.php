<?php

namespace App\Http\Resources;

use Illuminate\Contracts\Support\Arrayable;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Resources\Json\ResourceCollection;

class DocsTrustResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @param Request $request
     * @return array
     */
    public function toArray($request)
    {
        $pagination = new PaginationResource($this);
        return [
            'id' => $this->id,
            'name' => $this->name,
            'file' => new DocsTrustFileResource($this->docs_trust_file),
//            'file' => config('app.url') . '/storage/uploads/' . $this->file->file,
//            'employee' => new EmployeeResource($this->file->employee),
//            'date' => $this->file->date,
//            'date_expiration_start' => $this->file->date_expiration_start,
//            'date_expiration_end' => $this->file->date_expiration_end,
//            'entrust' => $this->file->entrust,
//            'direction' => $this->file->direction,
//            'department' =>  new DepartmentResource($this->file->department),
//            'profession' => new ProfessionResource($this->file->profession),
//            'agent' => $this->file->agent,
//            'docs_type' => $this->file->docs_type,
        ];
    }
}

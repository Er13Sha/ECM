<?php


namespace App\Repositories\Npa;


use App\Models\NPALink;

class NpaRepository
{
    public function create($data)
    {
        $npa = new NPALink();
        $npa->name = $data['name'];
        $npa->link = $data['link'];
        $npa->save();

        return $npa;
    }
}

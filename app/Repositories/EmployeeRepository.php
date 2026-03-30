<?php

namespace App\Repositories;

use App\Models\Employee;

class EmployeeRepository
{
    protected Employee $model;

    public function __construct(Employee $model)
    {
        $this->model = $model;
    }

    public function getCurrentEmployee(){
        return $this->model->where('user_id', auth()->user()->id)->first();
    }
}

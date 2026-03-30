<?php

namespace App\Http\Controllers;

use App\Http\Resources\EmployeeResource;
use App\Models\Department;
use App\Models\Employee;
use Illuminate\Http\Request;

class DepartmentController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function all(): \Illuminate\Http\JsonResponse
    {
        $departments = Department::orderBy('name')->get();
        return response()->json($departments);
    }

    public function getEmployee($id)
    {
        $employee = Employee::where('department_id', $id)->get();
        $employeeCollection = EmployeeResource::collection($employee);
        return response()->json($employeeCollection);
    }

}

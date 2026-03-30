<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    public function list(Request $request)
    {
        $usersQuery = User::with('employee');

        if ($request->department_id) {
            $usersQuery->whereHas('employee', function ($query) use ($request) {
                $query->where('department_id', $request->department_id);
            });
        }

        $users = $usersQuery->paginate(50);

        return response()->json($users);
    }

    public function get($id)
    {
        $user = User::find($id);
        $user->getPermissionsViaRoles();
        return response()->json($user);
    }

    public function update(Request $request, $id)
    {
        $user = User::find($id);
        $user->name = $request->name;
        $user->email = $request->email;
        $user->password = bcrypt($request->password);

        $user->syncRoles($request->role);
        return response()->json('updated');
    }
}

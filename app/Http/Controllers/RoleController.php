<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{

    public function list(Request $request)
    {
        $data = Role::with('permissions')->get();
        return response()->json($data);
    }

    public function get($id)
    {
        $data = Role::find($id);
        $data->permissions;
        return response()->json($data);
    }

    public function store(Request $request)
    {
        $role = Role::create([
            'name' => $request->guard_name,
            'name_ru' => $request->name,
        ]);
        $permissions = $request->permissions;

        if ($permissions && count($permissions) > 0) {
            foreach ($permissions as $permit) {
                $permission = Permission::where('name', $permit['name'])->first();
                $role->givePermissionTo($permission);
                $permission->assignRole($role);
            }
        }

        return response()->json('created');
    }


    public function update(Request $request, $id)
    {
        $role = Role::find($id);
        $permissions = $request->permissions;

        $permissions_name = [];

        if ($permissions && count($permissions) > 0) {
            foreach ($permissions as $permit) {
                $permissions_name[] = $permit['name'];
                $permission = Permission::where('name', $permit['name'])->first();
                $permission->assignRole([$role->id]);
            }
            $role->syncPermissions($permissions_name);
        }
        return response()->json('updated');
    }

    public function destroy($id)
    {
        $role = Role::find($id);
        $permissions = $role->permissions;

        if(count($permissions) > 0) {
            foreach ($permissions as $permission) {
                $role->revokePermissionTo($permission);
                $permission->removeRole($role);
            }
        }

        DB::table('roles')->where('id', $role->id)->delete();

        return response()->json('deleted');
    }

    public function permissions()
    {
        $permissions = Permission::all();
        return response()->json($permissions);
    }
}

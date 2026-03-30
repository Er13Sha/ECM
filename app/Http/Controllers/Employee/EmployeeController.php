<?php

namespace App\Http\Controllers\Employee;

use App\Http\Controllers\Controller;
use App\Http\Requests\Employee\StoreEmployeeRequest;
use App\Http\Requests\Employee\UpdateEmployeeRequest;
use App\Http\Resources\EmployeeResource;
use App\Http\Resources\EmployeeSimpleResource;
use App\Models\Employee;
use App\Models\EmployeeStatus;
use App\Models\User;
use App\Services\Employee\AvatarUploadService;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class EmployeeController extends Controller
{
    public function __construct(private AvatarUploadService $avatarService)
    {
    }

    private function buildEmployeeEmail(string $login): string
    {
        return $login . '@' . config('services.ecm.employee_email_domain');
    }

    public function countEmployee(): JsonResponse
    {
        return response()->json(Employee::count());
    }

    public function birthday(): JsonResponse
    {
        $currentMonth = Carbon::now()->format('m');

        $employees = Employee::with('department', 'profession')
            ->whereNotIn('profession_id', [13, 19])
            ->whereNotNull('birthdate')
            ->where('birthdate', '!=', 0)
            ->get();

        $result = $employees
            ->filter(fn($em) => date('m', $em->birthdate) === $currentMonth)
            ->map(fn($em) => [
                'fullname'   => trim("{$em->lastname} {$em->firstname} {$em->middlename}"),
                'department' => $em->department,
                'profession' => $em->profession,
                'id'         => $em->id,
                'birthdate'  => Carbon::now()->format('Y') . '-' . date('m.d', $em->birthdate),
            ])
            ->sortByDesc('birthdate')
            ->values();

        return response()->json($result);
    }

    public function getName(Request $request): JsonResponse
    {
        $query = Employee::select(
            'id', 'lastname', 'firstname', 'middlename',
            'profession_id', 'acting', 'department_id'
        )->orderBy('lastname');

        $query->when($request->department_id, fn($q) => $q->where('department_id', $request->department_id));

        return response()->json(EmployeeSimpleResource::collection($query->get()));
    }

    public function all(Request $request): JsonResponse|\Illuminate\Http\Resources\Json\AnonymousResourceCollection
    {
        if ($request->filter) {
            return response()->json(
                Employee::select('id', 'lastname', 'firstname', 'middlename', 'acting', 'profession_id')
                    ->orderBy('lastname')
                    ->get()
            );
        }

        return EmployeeResource::collection(Employee::orderBy('lastname')->get())->response();
    }

    public function list(Request $request): \Illuminate\Http\Resources\Json\AnonymousResourceCollection|\Illuminate\Http\JsonResponse
    {
        $query = Employee::select(
            'id', 'department_id', 'profession_id', 'employee_status_id',
            'lastname', 'firstname', 'middlename', 'photo',
            'phone', 'email', 'extension', 'cabinet'
        )->orderBy('lastname');

        $query->when($request->employee_id, fn($q) => $q->where('id', $request->employee_id))
              ->when($request->department_id, fn($q) => $q->where('department_id', $request->department_id))
              ->when($request->profession_id, fn($q) => $q->where('profession_id', $request->profession_id))
              ->when($request->status_id, fn($q) => $q->where('employee_status_id', $request->status_id))
              ->when($request->phone, fn($q) => $q->where('phone', 'like', "%{$request->phone}%"));

        return EmployeeResource::collection($query->paginate(10))->response();
    }

    public function get(int $id): JsonResponse
    {
        return response()->json(new EmployeeResource(Employee::findOrFail($id)));
    }

    public function store(StoreEmployeeRequest $request): JsonResponse
    {
        $email = $this->buildEmployeeEmail($request->login);

        $userExists = User::where('name', $request->login)
            ->orWhere('email', $email)
            ->exists();

        if ($userExists) {
            return response()->json(
                ['messages' => ['user' => ['Пользователь уже существует!']]],
                Response::HTTP_EXPECTATION_FAILED
            );
        }

        $user = User::create([
            'name'     => $request->login,
            'email'    => $email,
            'password' => bcrypt($request->password),
            'role_id'  => 3,
        ]);

        $employee             = new Employee();
        $employee->lastname   = $request->lastname;
        $employee->firstname  = $request->firstname;
        $employee->middlename = $request->middlename;
        $employee->extension  = $request->extension;
        $employee->cabinet    = $request->cabinet;
        $employee->profession_id      = $request->profession;
        $employee->phone              = $request->phone;
        $employee->email              = $email;
        $employee->department_id      = $request->department;
        $employee->employee_status_id = 6;
        $employee->user_id            = $user->id;
        $employee->text               = $request->text;
        $employee->acting             = $request->acting;

        if ($request->birthdate) {
            $employee->birthdate = strtotime($request->birthdate);
        }

        if ($request->photo) {
            $employee->photo = $this->avatarService->store($request->photo);
        }

        $employee->save();

        return response()->json(['success' => 'New employee created successfully!'], Response::HTTP_CREATED);
    }

    public function update(UpdateEmployeeRequest $request, int $id): JsonResponse
    {
        $employee = Employee::findOrFail($id);
        $user     = User::findOrFail($employee->user_id);

        if ($request->firstname) {
            $employee->firstname = $request->firstname;
        }
        if ($request->lastname) {
            $employee->lastname = $request->lastname;
        }
        if ($request->middlename) {
            $employee->middlename = $request->middlename;
        }
        if ($request->text) {
            $employee->text = $request->text;
        }
        if ($request->status_id) {
            $employee->employee_status_id = $request->status_id;
        }
        if ($request->profession_id) {
            $employee->profession_id = $request->profession_id;
        }
        if ($request->department_id) {
            $employee->department_id = $request->department_id;
        }
        if ($request->birthdate && !is_int($request->birthdate)) {
            $employee->birthdate = strtotime(Carbon::parse($request->birthdate)->format('Y-m-d') . ' 01:00');
        }
        if ($request->email) {
            $user->email     = $request->email;
            $employee->email = $request->email;
        }
        if ($request->email_password && strlen($request->email_password) > 0) {
            $user->email_password = $request->email_password;
        }
        if ($request->photo) {
            $employee->photo = $this->avatarService->replace($request->photo, (string) $employee->photo);
        }

        $employee->phone     = $request->tel;
        $employee->extension = $request->extension;
        $employee->cabinet   = $request->cabinet;
        $employee->acting    = $request->acting;

        $user->save();
        $employee->save();

        return response()->json(['success' => 'employee updated successfully!'], Response::HTTP_OK);
    }

    public function destroy(int $id): JsonResponse
    {
        $employee = Employee::findOrFail($id);
        User::findOrFail($employee->user_id)->delete();
        $employee->delete();

        return response()->json(['success' => 'employee delete successfully!']);
    }

    public function status(): JsonResponse
    {
        return response()->json(EmployeeStatus::all());
    }

    public function storeAvatar(Request $request, int $id): JsonResponse
    {
        $employee        = Employee::findOrFail($id);
        $employee->photo = $this->avatarService->replace($request->photo, (string) $employee->photo);
        $employee->save();

        return response()->json(['success' => 'employee avatar store successfully!']);
    }

    public function removeAvatar(int $id): JsonResponse
    {
        $employee = Employee::findOrFail($id);
        $this->avatarService->delete((string) $employee->photo);
        $employee->photo = '';
        $employee->save();

        return response()->json(['success' => 'employee avatar delete successfully!']);
    }
}

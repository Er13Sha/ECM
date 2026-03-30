<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        // \App\Models\User::factory(10)->create();

        // \App\Models\User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);

//        DB::table('priorities')->insert([
//            [
//                'id' => 1,
//                'name' => 'Высокий',
//            ],
//            [
//                'id' => 2,
//                'name' => 'Средний',
//            ],
//            [
//                'id' => 3,
//                'name' => 'Низкий',
//            ],
//        ]);

        DB::table('permissions')->insert(array(
            array(
                'name' => 'create_user',
                'name_ru' => 'Пользователь (создание)',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'create_role',
                'name_ru' => 'Роль (создание)',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'create_knowledge',
                'name_ru' => 'ВНД (создание)',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'create_feed',
                'name_ru' => 'Живая лента (создание)',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'read_feed',
                'name_ru' => 'Живая лента (чтение)',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'create_polling',
                'name_ru' => 'Опрос/Голосования/Тест (создание)',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'create_gallery',
                'name_ru' => 'Галерея (создание)',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'delete_sample',
                'name_ru' => 'Шаблоны документов (удалить)',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'read_polling',
                'name_ru' => 'Просмотр результатов',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'execute_application',
                'name_ru' => 'Исполнение заявок (Service Desk)',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'create_agenda',
                'name_ru' => 'Отчет к аппаратному совещанию (протокольное поручение)',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'read_agenda',
                'name_ru' => 'Отчет к аппаратному совещанию (создание)',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'create_learning',
                'name_ru' => 'Обучающие материалы (создание)',
                'guard_name' => 'sanctum',
            ),
            array(
                'name' => 'create_trust',
                'name_ru' => 'Доверенность (создание)',
                'guard_name' => 'sanctum',
            ),
        ));

        $role = Role::create(['name' => 'admin', 'guard_name' =>'sanctum']);

        $permissions = Permission::pluck('id','id')->all();

        $role->syncPermissions($permissions);

        $user = User::find(1);
        $user->assignRole([$role->id]);
    }
}

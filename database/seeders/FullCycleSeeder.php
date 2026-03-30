<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class FullCycleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('permissions')->insert(array(
            array(
                'name' => 'read_full_cycle',
                'name_ru' => 'Полный цикл (чтение)',
                'guard_name' => 'sanctum',
            ),
        ));
    }
}

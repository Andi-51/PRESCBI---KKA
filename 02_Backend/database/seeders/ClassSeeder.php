<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ClassSeeder extends Seeder
{
    public function run()
    {
        \Illuminate\Support\Facades\DB::table('classes')->insert([
            ['name' => 'X RPL 1', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'X RPL 2', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'X RPL 3', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'X RPL 4', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'X DKV 1', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'X DKV 2', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'X DKV 3', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'X DKV 4', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'XI RPL 1', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'XI RPL 2', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'XI RPL 3', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'XI RPL 4', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'XI DKV 1', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'XI DKV 2', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'XI DKV 3', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'XI DKV 4', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}

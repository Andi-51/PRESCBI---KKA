<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class StudentSeeder extends Seeder
{
    public function run()
    {
        $faker = Faker::create('id_ID');

        // Get all class IDs
        $classes = DB::table('classes')->pluck('id');

        // Starting NIS
        $nisCounter = 15301;

        foreach ($classes as $classId) {
            for ($i = 0; $i < 10; $i++) {
                DB::table('students')->insert([
                    'name' => $faker->name,
                    'class_id' => $classId,
                    'nis' => (string) $nisCounter++,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }
}

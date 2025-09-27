<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = [
            [
                'name' => 'Ana María González',
                'carne' => '2021001',
                'email' => 'ana.gonzalez@universidad.edu',
                'password' => Hash::make('password123'),
            ],
            [
                'name' => 'Carlos Eduardo Ramírez',
                'carne' => '2021002',
                'email' => 'carlos.ramirez@universidad.edu',
                'password' => Hash::make('password123'),
            ],
            [
                'name' => 'Lucía Fernández Herrera',
                'carne' => '2020045',
                'email' => 'lucia.fernandez@universidad.edu',
                'password' => Hash::make('password123'),
            ],
            [
                'name' => 'Miguel Ángel Torres',
                'carne' => '2019078',
                'email' => 'miguel.torres@universidad.edu',
                'password' => Hash::make('password123'),
            ],
            [
                'name' => 'Valeria Castillo Mendoza',
                'carne' => '2022015',
                'email' => 'valeria.castillo@universidad.edu',
                'password' => Hash::make('password123'),
            ],
        ];

        foreach ($users as $user) {
            User::create($user);
        }
    }
}

<?php

namespace Database\Seeders;

use App\Models\Loan;
use Carbon\Carbon;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class LoanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Préstamos activos
        $activeLoans = [
            [
                'user_id' => 1, // Ana María González
                'book_id' => 1, // Cien años de soledad
                'fecha_prestamo' => Carbon::now()->subDays(5)->toDateString(),
                'fecha_devolucion' => null,
            ],
            [
                'user_id' => 2, // Carlos Eduardo Ramírez
                'book_id' => 3, // 1984
                'fecha_prestamo' => Carbon::now()->subDays(10)->toDateString(),
                'fecha_devolucion' => null,
            ],
            [
                'user_id' => 4, // Miguel Ángel Torres
                'book_id' => 7, // Rayuela
                'fecha_prestamo' => Carbon::now()->subDays(20)->toDateString(),
                'fecha_devolucion' => null,
            ],
        ];

        // Préstamos ya devueltos (historial)
        $returnedLoans = [
            [
                'user_id' => 3, // Lucía Fernández
                'book_id' => 4, // El Principito
                'fecha_prestamo' => Carbon::now()->subDays(30)->toDateString(),
                'fecha_devolucion' => Carbon::now()->subDays(15)->toDateString(),
            ],
            [
                'user_id' => 5, // Valeria Castillo
                'book_id' => 2, // Don Quijote
                'fecha_prestamo' => Carbon::now()->subDays(45)->toDateString(),
                'fecha_devolucion' => Carbon::now()->subDays(25)->toDateString(),
            ],
        ];

        // Crear préstamos activos
        foreach ($activeLoans as $loan) {
            Loan::create($loan);
        }

        // Crear historial de préstamos
        foreach ($returnedLoans as $loan) {
            Loan::create($loan);
        }
    }
}

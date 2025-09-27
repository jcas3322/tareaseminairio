<?php

namespace Database\Seeders;

use App\Models\Book;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $books = [
            [
                'titulo' => 'Cien años de soledad',
                'autor' => 'Gabriel García Márquez',
                'ano' => 1967,
            ],
            [
                'titulo' => 'Don Quijote de la Mancha',
                'autor' => 'Miguel de Cervantes',
                'ano' => 1605,
            ],
            [
                'titulo' => '1984',
                'autor' => 'George Orwell',
                'ano' => 1949,
            ],
            [
                'titulo' => 'El Principito',
                'autor' => 'Antoine de Saint-Exupéry',
                'ano' => 1943,
            ],
            [
                'titulo' => 'Orgullo y prejuicio',
                'autor' => 'Jane Austen',
                'ano' => 1813,
            ],
            [
                'titulo' => 'La metamorfosis',
                'autor' => 'Franz Kafka',
                'ano' => 1915,
            ],
            [
                'titulo' => 'Rayuela',
                'autor' => 'Julio Cortázar',
                'ano' => 1963,
            ],
            [
                'titulo' => 'El amor en los tiempos del cólera',
                'autor' => 'Gabriel García Márquez',
                'ano' => 1985,
            ],
            [
                'titulo' => 'Crimen y castigo',
                'autor' => 'Fiódor Dostoyevski',
                'ano' => 1866,
            ],
            [
                'titulo' => 'El gran Gatsby',
                'autor' => 'F. Scott Fitzgerald',
                'ano' => 1925,
            ],
        ];

        foreach ($books as $book) {
            Book::create($book);
        }
    }
}

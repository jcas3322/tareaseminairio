<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Book extends Model
{
    protected $fillable = [
        'titulo',
        'autor',
        'ano',
    ];

    /**
     * Obtener los préstamos de este libro
     */
    public function loans(): HasMany
    {
        return $this->hasMany(Loan::class);
    }

    /**
     * Verificar si el libro está actualmente prestado
     */
    public function isLoaned(): bool
    {
        return $this->loans()->whereNull('fecha_devolucion')->exists();
    }

    /**
     * Obtener el préstamo activo actual
     */
    public function currentLoan()
    {
        return $this->loans()->whereNull('fecha_devolucion')->with('user')->first();
    }
}

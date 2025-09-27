<?php

use App\Http\Controllers\BookController;
use App\Http\Controllers\LoanController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Dashboard');
})->name('home');

// Rutas para libros
Route::resource('books', BookController::class);

// Rutas para usuarios
Route::resource('users', UserController::class);

// Rutas para préstamos
Route::resource('loans', LoanController::class);
Route::put('loans/{loan}/return', [LoanController::class, 'return'])->name('loans.return');
Route::get('loans-report', [LoanController::class, 'report'])->name('loans.report');

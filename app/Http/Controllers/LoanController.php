<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\Loan;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;
use Carbon\Carbon;

class LoanController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $loans = Loan::with(['user', 'book'])
            ->orderBy('fecha_prestamo', 'desc')
            ->get()
            ->map(function ($loan) {
                return [
                    'id' => $loan->id,
                    'usuario' => $loan->user->name,
                    'carne' => $loan->user->carne,
                    'libro' => $loan->book->titulo,
                    'autor' => $loan->book->autor,
                    'fecha_prestamo' => $loan->fecha_prestamo->format('Y-m-d'),
                    'fecha_devolucion' => $loan->fecha_devolucion?->format('Y-m-d'),
                    'activo' => $loan->isActive(),
                ];
            });

        return Inertia::render('Loans/Index', [
            'loans' => $loans
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        $users = User::select('id', 'name', 'carne')->orderBy('name')->get();
        $books = Book::select('id', 'titulo', 'autor')
            ->whereDoesntHave('loans', function ($query) {
                $query->whereNull('fecha_devolucion');
            })
            ->orderBy('titulo')
            ->get();

        return Inertia::render('Loans/Create', [
            'users' => $users,
            'books' => $books
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
            'book_id' => 'required|exists:books,id',
        ]);

        // Verificar que el libro no esté prestado
        $book = Book::find($request->book_id);
        if ($book->isLoaned()) {
            return redirect()->back()->with('error', 'El libro ya está prestado.');
        }

        Loan::create([
            'user_id' => $request->user_id,
            'book_id' => $request->book_id,
            'fecha_prestamo' => Carbon::now()->toDateString(),
        ]);

        return redirect()->route('loans.index')->with('success', 'Préstamo registrado exitosamente.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Loan $loan): Response
    {
        $loan->load(['user', 'book']);

        return Inertia::render('Loans/Show', [
            'loan' => $loan
        ]);
    }

    /**
     * Devolver un libro
     */
    public function return(Loan $loan): RedirectResponse
    {
        if (!$loan->isActive()) {
            return redirect()->back()->with('error', 'Este préstamo ya fue devuelto.');
        }

        $loan->update([
            'fecha_devolucion' => Carbon::now()->toDateString(),
        ]);

        return redirect()->route('loans.index')->with('success', 'Libro devuelto exitosamente.');
    }

    /**
     * Generar reporte de préstamos
     */
    public function report(): Response
    {
        $activeLoans = Loan::with(['user', 'book'])
            ->whereNull('fecha_devolucion')
            ->orderBy('fecha_prestamo')
            ->get()
            ->map(function ($loan) {
                return [
                    'id' => $loan->id,
                    'usuario' => $loan->user->name,
                    'carne' => $loan->user->carne,
                    'libro' => $loan->book->titulo,
                    'autor' => $loan->book->autor,
                    'fecha_prestamo' => $loan->fecha_prestamo->format('d/m/Y'),
                    'dias_prestado' => Carbon::now()->diffInDays($loan->fecha_prestamo),
                ];
            });

        $totalBooks = Book::count();
        $loanedBooks = Book::whereHas('loans', function ($query) {
            $query->whereNull('fecha_devolucion');
        })->count();
        $availableBooks = $totalBooks - $loanedBooks;

        $stats = [
            'total_libros' => $totalBooks,
            'libros_prestados' => $loanedBooks,
            'libros_disponibles' => $availableBooks,
        ];

        return Inertia::render('Loans/Report', [
            'activeLoans' => $activeLoans,
            'stats' => $stats
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Loan $loan): RedirectResponse
    {
        $loan->delete();

        return redirect()->route('loans.index')->with('success', 'Registro de préstamo eliminado exitosamente.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        // No implementado - los préstamos no se editan, solo se devuelven
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        // No implementado - los préstamos no se editan, solo se devuelven
    }
}

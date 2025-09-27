<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class BookController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $books = Book::with('loans.user')->orderBy('titulo')->get()->map(function ($book) {
            return [
                'id' => $book->id,
                'titulo' => $book->titulo,
                'autor' => $book->autor,
                'ano' => $book->ano,
                'prestado' => $book->isLoaned(),
                'usuario_actual' => $book->currentLoan()?->user->name ?? null,
                'carne_actual' => $book->currentLoan()?->user->carne ?? null,
            ];
        });

        return Inertia::render('Books/Index', [
            'books' => $books
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('Books/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'titulo' => 'required|string|max:255',
            'autor' => 'required|string|max:255',
            'ano' => 'required|integer|min:1000|max:' . date('Y'),
        ]);

        Book::create($request->only(['titulo', 'autor', 'ano']));

        return redirect()->route('books.index')->with('success', 'Libro creado exitosamente.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Book $book): Response
    {
        $book->load(['loans.user' => function ($query) {
            $query->select('id', 'name', 'carne');
        }]);

        return Inertia::render('Books/Show', [
            'book' => $book
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Book $book): Response
    {
        return Inertia::render('Books/Edit', [
            'book' => $book
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Book $book): RedirectResponse
    {
        $request->validate([
            'titulo' => 'required|string|max:255',
            'autor' => 'required|string|max:255',
            'ano' => 'required|integer|min:1000|max:' . date('Y'),
        ]);

        $book->update($request->only(['titulo', 'autor', 'ano']));

        return redirect()->route('books.index')->with('success', 'Libro actualizado exitosamente.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Book $book): RedirectResponse
    {
        if ($book->isLoaned()) {
            return redirect()->back()->with('error', 'No se puede eliminar un libro que está prestado.');
        }

        $book->delete();

        return redirect()->route('books.index')->with('success', 'Libro eliminado exitosamente.');
    }
}

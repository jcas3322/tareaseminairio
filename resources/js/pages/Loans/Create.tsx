import { Head, useForm } from '@inertiajs/react';
import AppLayout from '../../layouts/AppLayout';

interface User {
    id: number;
    name: string;
    carne: string;
}

interface Book {
    id: number;
    titulo: string;
    autor: string;
}

interface Props {
    users: User[];
    books: Book[];
}

export default function Create({ users, books }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        user_id: '',
        book_id: '',
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/loans');
    }

    return (
        <AppLayout title="Nuevo Préstamo">
            <Head title="Nuevo Préstamo" />

            <div className="bg-white shadow-xl sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                        Registrar Nuevo Préstamo
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">
                        Selecciona el usuario y el libro para registrar un nuevo préstamo.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="px-4 py-5 sm:p-6 space-y-6">
                    <div>
                        <label htmlFor="user_id" className="block text-sm font-medium text-gray-700">
                            Usuario
                        </label>
                        <div className="mt-1">
                            <select
                                id="user_id"
                                value={data.user_id}
                                onChange={(e) => setData('user_id', e.target.value)}
                                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm"
                                required
                            >
                                <option value="">Seleccionar usuario...</option>
                                {users.map((user) => (
                                    <option key={user.id} value={user.id}>
                                        {user.name} (Carné: {user.carne})
                                    </option>
                                ))}
                            </select>
                        </div>
                        {errors.user_id && (
                            <p className="mt-2 text-sm text-red-600">{errors.user_id}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="book_id" className="block text-sm font-medium text-gray-700">
                            Libro
                        </label>
                        <div className="mt-1">
                            <select
                                id="book_id"
                                value={data.book_id}
                                onChange={(e) => setData('book_id', e.target.value)}
                                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500 sm:text-sm"
                                required
                            >
                                <option value="">Seleccionar libro...</option>
                                {books.map((book) => (
                                    <option key={book.id} value={book.id}>
                                        {book.titulo} - {book.autor}
                                    </option>
                                ))}
                            </select>
                        </div>
                        {errors.book_id && (
                            <p className="mt-2 text-sm text-red-600">{errors.book_id}</p>
                        )}
                        {books.length === 0 && (
                            <p className="mt-2 text-sm text-yellow-600">
                                No hay libros disponibles para préstamo en este momento.
                            </p>
                        )}
                    </div>

                    <div className="bg-gray-50 p-4 rounded-md">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <h3 className="text-sm font-medium text-gray-800">
                                    Información del Préstamo
                                </h3>
                                <div className="mt-2 text-sm text-gray-600">
                                    <ul className="list-disc list-inside space-y-1">
                                        <li>La fecha de préstamo será registrada automáticamente como hoy.</li>
                                        <li>Solo se muestran libros disponibles (no prestados actualmente).</li>
                                        <li>Todos los usuarios registrados pueden solicitar préstamos.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                        <a
                            href="/loans"
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
                        >
                            Cancelar
                        </a>
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-yellow-600 hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:opacity-50"
                        >
                            {processing ? 'Registrando...' : 'Registrar Préstamo'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
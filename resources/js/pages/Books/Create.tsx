import { Head, useForm } from '@inertiajs/react';
import AppLayout from '../../layouts/AppLayout';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        titulo: '',
        autor: '',
        ano: new Date().getFullYear(),
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        post('/books');
    }

    return (
        <AppLayout title="Crear Libro">
            <Head title="Crear Libro" />

            <div className="bg-white shadow-xl sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                        Agregar Nuevo Libro
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">
                        Completa la información del libro que deseas agregar al catálogo.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="px-4 py-5 sm:p-6 space-y-6">
                    <div>
                        <label htmlFor="titulo" className="block text-sm font-medium text-gray-700">
                            Título
                        </label>
                        <div className="mt-1">
                            <input
                                type="text"
                                id="titulo"
                                value={data.titulo}
                                onChange={(e) => setData('titulo', e.target.value)}
                                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                required
                            />
                        </div>
                        {errors.titulo && (
                            <p className="mt-2 text-sm text-red-600">{errors.titulo}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="autor" className="block text-sm font-medium text-gray-700">
                            Autor
                        </label>
                        <div className="mt-1">
                            <input
                                type="text"
                                id="autor"
                                value={data.autor}
                                onChange={(e) => setData('autor', e.target.value)}
                                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                required
                            />
                        </div>
                        {errors.autor && (
                            <p className="mt-2 text-sm text-red-600">{errors.autor}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="ano" className="block text-sm font-medium text-gray-700">
                            Año de Publicación
                        </label>
                        <div className="mt-1">
                            <input
                                type="number"
                                id="ano"
                                min="1000"
                                max={new Date().getFullYear()}
                                value={data.ano}
                                onChange={(e) => setData('ano', parseInt(e.target.value))}
                                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                required
                            />
                        </div>
                        {errors.ano && (
                            <p className="mt-2 text-sm text-red-600">{errors.ano}</p>
                        )}
                    </div>

                    <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                        <a
                            href="/books"
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            Cancelar
                        </a>
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                        >
                            {processing ? 'Guardando...' : 'Guardar Libro'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
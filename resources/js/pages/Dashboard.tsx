import { Head, Link } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <>
            <Head title="Sistema de Biblioteca" />
            <div className="min-h-screen bg-gray-100">
                <nav className="bg-white shadow">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex">
                                <div className="flex-shrink-0 flex items-center">
                                    <h1 className="text-xl font-bold text-gray-900">Sistema de Biblioteca</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>

                <div className="py-12">
                    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                        <div className="bg-white overflow-hidden shadow-xl sm:rounded-lg">
                            <div className="p-6 sm:px-20 bg-white border-b border-gray-200">
                                <div className="mt-8 text-2xl font-semibold text-gray-900">
                                    ¡Bienvenido al Sistema de Biblioteca!
                                </div>

                                <div className="mt-6 text-gray-500">
                                    Un sistema completo para gestionar libros, usuarios y préstamos de manera eficiente.
                                </div>
                            </div>

                            <div className="bg-gray-200 bg-opacity-25 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 p-6 lg:p-8">
                                <div className="bg-white rounded-lg shadow p-6">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0">
                                            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <h3 className="text-lg font-medium text-gray-900">Libros</h3>
                                            <p className="text-sm text-gray-500">Gestiona el catálogo de libros</p>
                                        </div>
                                    </div>
                                    <div className="mt-4">
                                        <Link href="/books" className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md text-xs text-white uppercase tracking-widest hover:bg-blue-700 transition ease-in-out duration-150">
                                            Ver Libros
                                        </Link>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow p-6">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0">
                                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <h3 className="text-lg font-medium text-gray-900">Usuarios</h3>
                                            <p className="text-sm text-gray-500">Administra usuarios del sistema</p>
                                        </div>
                                    </div>
                                    <div className="mt-4">
                                        <Link href="/users" className="inline-flex items-center px-4 py-2 bg-green-600 border border-transparent rounded-md text-xs text-white uppercase tracking-widest hover:bg-green-700 transition ease-in-out duration-150">
                                            Ver Usuarios
                                        </Link>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow p-6">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0">
                                            <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a4 4 0 118 0v4m-4 12c-5 0-8-3-8-8s3-8 8-8 8 3 8 8-3 8-8 8z" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <h3 className="text-lg font-medium text-gray-900">Préstamos</h3>
                                            <p className="text-sm text-gray-500">Control de préstamos y devoluciones</p>
                                        </div>
                                    </div>
                                    <div className="mt-4">
                                        <Link href="/loans" className="inline-flex items-center px-4 py-2 bg-yellow-600 border border-transparent rounded-md text-xs text-white uppercase tracking-widest hover:bg-yellow-700 transition ease-in-out duration-150">
                                            Ver Préstamos
                                        </Link>
                                    </div>
                                </div>

                                <div className="bg-white rounded-lg shadow p-6">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0">
                                            <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                        </div>
                                        <div className="ml-4">
                                            <h3 className="text-lg font-medium text-gray-900">Reportes</h3>
                                            <p className="text-sm text-gray-500">Visualiza estadísticas y reportes</p>
                                        </div>
                                    </div>
                                    <div className="mt-4">
                                        <Link href="/loans-report" className="inline-flex items-center px-4 py-2 bg-purple-600 border border-transparent rounded-md text-xs text-white uppercase tracking-widest hover:bg-purple-700 transition ease-in-out duration-150">
                                            Ver Reportes
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
import { Head } from '@inertiajs/react';
import AppLayout from '../../layouts/AppLayout';

interface ActiveLoan {
    id: number;
    usuario: string;
    carne: string;
    libro: string;
    autor: string;
    fecha_prestamo: string;
    dias_prestado: number;
}

interface Stats {
    total_libros: number;
    libros_prestados: number;
    libros_disponibles: number;
}

interface Props {
    activeLoans: ActiveLoan[];
    stats: Stats;
}

export default function Report({ activeLoans, stats }: Props) {
    return (
        <AppLayout title="Reporte de Préstamos">
            <Head title="Reporte de Préstamos" />
            
            <div className="space-y-6">
                {/* Estadísticas */}
                <div className="bg-white shadow-xl sm:rounded-lg">
                    <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                        <h3 className="text-lg leading-6 font-medium text-gray-900">
                            Estadísticas Generales
                        </h3>
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">
                            Resumen del estado actual de la biblioteca
                        </p>
                    </div>
                    <div className="px-4 py-5 sm:p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-blue-50 overflow-hidden shadow rounded-lg">
                                <div className="p-5">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0">
                                            <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                            </svg>
                                        </div>
                                        <div className="ml-5 w-0 flex-1">
                                            <dl>
                                                <dt className="text-sm font-medium text-gray-500 truncate">
                                                    Total de Libros
                                                </dt>
                                                <dd className="text-lg font-medium text-gray-900">
                                                    {stats.total_libros}
                                                </dd>
                                            </dl>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-red-50 overflow-hidden shadow rounded-lg">
                                <div className="p-5">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0">
                                            <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                            </svg>
                                        </div>
                                        <div className="ml-5 w-0 flex-1">
                                            <dl>
                                                <dt className="text-sm font-medium text-gray-500 truncate">
                                                    Libros Prestados
                                                </dt>
                                                <dd className="text-lg font-medium text-gray-900">
                                                    {stats.libros_prestados}
                                                </dd>
                                            </dl>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-green-50 overflow-hidden shadow rounded-lg">
                                <div className="p-5">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0">
                                            <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div className="ml-5 w-0 flex-1">
                                            <dl>
                                                <dt className="text-sm font-medium text-gray-500 truncate">
                                                    Libros Disponibles
                                                </dt>
                                                <dd className="text-lg font-medium text-gray-900">
                                                    {stats.libros_disponibles}
                                                </dd>
                                            </dl>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Barra de progreso */}
                        <div className="mt-8">
                            <div className="flex justify-between text-sm text-gray-600 mb-2">
                                <span>Ocupación de la biblioteca</span>
                                <span>
                                    {stats.total_libros > 0 
                                        ? Math.round((stats.libros_prestados / stats.total_libros) * 100)
                                        : 0}%
                                </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                    className="bg-red-600 h-2 rounded-full transition-all duration-300" 
                                    style={{ 
                                        width: stats.total_libros > 0 
                                            ? `${(stats.libros_prestados / stats.total_libros) * 100}%` 
                                            : '0%' 
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Libros Prestados */}
                <div className="bg-white shadow-xl sm:rounded-lg">
                    <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                        <h3 className="text-lg leading-6 font-medium text-gray-900">
                            Libros Actualmente Prestados
                        </h3>
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">
                            Lista detallada de todos los préstamos activos
                        </p>
                    </div>

                    <div className="overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Usuario
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Libro
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Fecha de Préstamo
                                        </th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Días Prestado
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {activeLoans.map((loan) => (
                                        <tr key={loan.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {loan.usuario}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        Carné: {loan.carne}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {loan.libro}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        por {loan.autor}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {loan.fecha_prestamo}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    loan.dias_prestado > 30 
                                                        ? 'bg-red-100 text-red-800' 
                                                        : loan.dias_prestado > 14 
                                                        ? 'bg-yellow-100 text-yellow-800'
                                                        : 'bg-green-100 text-green-800'
                                                }`}>
                                                    {loan.dias_prestado} días
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                    {activeLoans.length === 0 && (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">
                                                <div className="py-8">
                                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    <h3 className="mt-2 text-sm font-medium text-gray-900">¡Excelente!</h3>
                                                    <p className="mt-1 text-sm text-gray-500">
                                                        No hay préstamos activos en este momento.
                                                    </p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
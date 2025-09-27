import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '../../layouts/AppLayout';

interface Loan {
    id: number;
    usuario: string;
    carne: string;
    libro: string;
    autor: string;
    fecha_prestamo: string;
    fecha_devolucion: string | null;
    activo: boolean;
}

interface Props {
    loans: Loan[];
}

export default function Index({ loans }: Props) {
    const handleReturn = (id: number) => {
        if (confirm('¿Confirmas la devolución de este libro?')) {
            router.put(`/loans/${id}/return`);
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('¿Estás seguro de que deseas eliminar este registro de préstamo?')) {
            router.delete(`/loans/${id}`);
        }
    };

    return (
        <AppLayout title="Préstamos">
            <Head title="Préstamos" />
            
            <div className="bg-white shadow-xl sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="text-lg leading-6 font-medium text-gray-900">
                                Control de Préstamos
                            </h3>
                            <p className="mt-1 max-w-2xl text-sm text-gray-500">
                                Gestiona todos los préstamos y devoluciones de libros
                            </p>
                        </div>
                        <Link 
                            href="/loans/create"
                            className="inline-flex items-center px-4 py-2 bg-yellow-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-yellow-700"
                        >
                            Nuevo Préstamo
                        </Link>
                    </div>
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
                                        Fechas
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Estado
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Acciones
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {loans.map((loan) => (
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
                                            <div>
                                                <div>Prestado: {loan.fecha_prestamo}</div>
                                                {loan.fecha_devolucion && (
                                                    <div>Devuelto: {loan.fecha_devolucion}</div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                loan.activo 
                                                    ? 'bg-red-100 text-red-800' 
                                                    : 'bg-green-100 text-green-800'
                                            }`}>
                                                {loan.activo ? 'Activo' : 'Devuelto'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                            {loan.activo && (
                                                <button
                                                    onClick={() => handleReturn(loan.id)}
                                                    className="text-green-600 hover:text-green-900"
                                                >
                                                    Devolver
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleDelete(loan.id)}
                                                className="text-red-600 hover:text-red-900"
                                            >
                                                Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {loans.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">
                                            No hay préstamos registrados.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
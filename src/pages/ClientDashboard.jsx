import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FileText, ChevronRight, Clock } from 'lucide-react';

const ClientDashboard = () => {
    const { user } = useAuth();
    const [templates, setTemplates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTemplates = async () => {
            if (!user) return;
            try {
                const response = await fetch(`http://localhost:3001/api/client/templates?userId=${user.id || user._id}`);
                if (!response.ok) {
                    throw new Error('Error al cargar los formularios');
                }
                const data = await response.json();
                setTemplates(data);
            } catch (err) {
                console.error(err);
                setError('No se pudieron cargar sus formularios asignados.');
            } finally {
                setLoading(false);
            }
        };

        fetchTemplates();
    }, [user]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 pt-24 px-4 sm:px-6 lg:px-8 flex justify-center items-start">
                <div className="animate-pulse text-slate-500">Cargando formularios...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 pt-24 px-4 sm:px-6 lg:px-8 pb-12">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Mis Formularios</h1>
                    <p className="mt-2 text-slate-600">Gestione y complete sus formularios asignados.</p>
                </div>

                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
                        <div className="flex">
                            <div className="ml-3">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                {templates.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
                        <div className="mx-auto h-12 w-12 text-slate-400 mb-4">
                            <FileText size={48} />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900">No tiene formularios asignados</h3>
                        <p className="mt-2 text-slate-500">Contacte a su administrador si cree que esto es un error.</p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {templates.map((template) => (
                            <div key={template._id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group">
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="p-2 bg-blue-50 rounded-lg text-blue-600 group-hover:bg-blue-100 transition-colors">
                                            <FileText size={24} />
                                        </div>
                                        {/* Optional: Status badge if we had status logic */}
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            Asignado
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                                        {template.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                                        {template.description || 'Sin descripción disponible.'}
                                    </p>

                                    <div className="flex items-center text-xs text-slate-500 mb-4">
                                        <Clock size={14} className="mr-1" />
                                        <span>Última actualización: {new Date(template.updatedAt || Date.now()).toLocaleDateString()}</span>
                                    </div>

                                    <Link
                                        to={`/fill/${template._id}`}
                                        className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors"
                                    >
                                        Completar Formulario
                                        <ChevronRight size={16} className="ml-2" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClientDashboard;

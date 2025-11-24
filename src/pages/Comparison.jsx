import React from 'react';
import { Link } from 'react-router-dom';
import { X, Check, Camera, Cctv } from 'lucide-react';

const Comparison = () => {
    return (
        <section id="comparison" className="fade-in bg-slate-50 min-h-screen">
            
            {/* Header de la página */}
            <div className="bg-korion-900 text-white py-16 pt-32">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-4">Comparador de Productos</h2>
                    <p className="text-xl text-slate-300">Compara características técnicas de equipos similares.</p>
                </div>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h3 className="text-2xl font-bold text-korion-900 mb-6">Cámaras IP Destacadas</h3>

                <div className="overflow-x-auto bg-white rounded-xl shadow-lg border border-slate-200">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead>
                            <tr className="bg-korion-50">
                                <th className="p-4 text-left font-bold text-korion-900">Característica</th>
                                <th className="p-4 font-bold text-korion-900 text-center">Modelo A (4MP)</th>
                                <th className="p-4 font-bold text-korion-900 text-center">Modelo B (8MP)</th>
                                <th className="p-4 font-bold text-korion-900 text-center">Modelo C (PTZ)</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            <tr>
                                <td className="p-4 font-semibold text-slate-700">Resolución Máx.</td>
                                <td className="p-4 text-center">4 Megapíxeles (2K)</td>
                                <td className="p-4 text-center text-korion-600 font-bold">8 Megapíxeles (4K)</td>
                                <td className="p-4 text-center">5 Megapíxeles (2.5K)</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-semibold text-slate-700">Visión Nocturna</td>
                                <td className="p-4 text-center">IR 30m</td>
                                <td className="p-4 text-center">IR 60m</td>
                                <td className="p-4 text-center">IR 100m (Laser)</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-semibold text-slate-700">Zoom Óptico</td>
                                <td className="p-4 text-center"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                                <td className="p-4 text-center">4x</td>
                                <td className="p-4 text-center text-korion-600 font-bold">25x</td>
                            </tr>
                            <tr>
                                <td className="p-4 font-semibold text-slate-700">Audio Bidireccional</td>
                                <td className="p-4 text-center"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                                <td className="p-4 text-center"><Check className="w-5 h-5 text-green-500 mx-auto" /></td>
                                <td className="p-4 text-center"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                            </tr>
                            <tr>
                                <td className="p-4 font-semibold text-slate-700">Resistencia (IP)</td>
                                <td className="p-4 text-center">IP67</td>
                                <td className="p-4 text-center">IP67</td>
                                <td className="p-4 text-center">IP66</td>
                            </tr>
                            <tr className="bg-korion-50">
                                <td className="p-4 font-semibold text-slate-700">Precio Estimado</td>
                                <td className="p-4 text-center font-bold text-korion-900">US $110</td>
                                <td className="p-4 text-center font-bold text-korion-900">US $190</td>
                                <td className="p-4 text-center font-bold text-korion-900">US $450</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="text-center mt-12">
                    <Link to="/configurator" className="inline-flex items-center font-semibold text-white bg-korion-600 px-6 py-3 rounded-lg hover:bg-korion-700 transition-colors shadow-lg">
                        Diseñar mi Sistema de Cámaras <Cctv className="ml-2 w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Comparison;
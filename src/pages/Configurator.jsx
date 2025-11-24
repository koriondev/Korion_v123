import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Store, Video, Monitor, ListChecks, MessageCircle, Loader2 } from 'lucide-react';
import Swal from 'sweetalert2';

const BASE_COST = {
    NVR: 150,       // Grabador promedio
    CAM_UNIT: 80,   // Costo promedio por cámara
    INSTALLATION_RATE: 200 // Tarifa base de instalación
};

const Configurator = () => {
    const navigate = useNavigate();
    const [config, setConfig] = useState({
        location: { option: '', price: 0 },
        coverage: { option: '', cameras: 0, price: 0 },
        storage: { option: '', price: 0 }
    });
    const [finalEstimate, setFinalEstimate] = useState(0);
    const isComplete = config.location.option && config.coverage.option && config.storage.option;

    // Efecto para calcular la cotización cada vez que cambia la configuración
    useEffect(() => {
        if (isComplete) {
            // Cálculo de componentes
            const totalCamerasCost = config.coverage.cameras * BASE_COST.CAM_UNIT;
            const totalHardware = totalCamerasCost + BASE_COST.NVR + config.storage.price;
            const totalService = BASE_COST.INSTALLATION_RATE + config.location.price; // Location is a difficulty factor

            setFinalEstimate(totalHardware + totalService);
        } else {
            setFinalEstimate(0);
        }
    }, [config, isComplete]);


    const selectConfig = (type, option, value, cameras = 0) => {
        if (type === 'location') {
            setConfig(prev => ({ ...prev, location: { option: option, price: value } }));
        } else if (type === 'coverage') {
            setConfig(prev => ({ ...prev, coverage: { option: option, cameras: cameras, price: cameras * BASE_COST.CAM_UNIT } }));
        } else if (type === 'storage') {
            setConfig(prev => ({ ...prev, storage: { option: option, price: value } }));
        }
    };

    const sendConfigQuote = () => {
        const message = `Hola Korion, me gustaría cotizar un sistema de cámaras con las siguientes especificaciones:
- Ubicación: ${config.location.option}
- Cobertura: ${config.coverage.cameras} cámaras (${config.coverage.option})
- Almacenamiento: ${config.storage.option} días
- Estimado Preliminar: US $${finalEstimate.toLocaleString()}
Por favor, envíenme una cotización detallada.`;
        
        window.open(`https://wa.me/18499195711?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <section id="configurator" className="fade-in bg-slate-50 min-h-screen">
            <div className="bg-korion-900 text-white py-16 pt-32">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-4">Configurador de Sistemas de CCTV</h2>
                    <p className="text-xl text-slate-300">Selecciona tus necesidades y obtén una cotización preliminar.</p>
                </div>
            </div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                    
                    {/* Paso 1: Tipo de Ubicación */}
                    <h3 className="text-2xl font-bold text-korion-900 mb-6 flex items-center"><ListChecks className="w-6 h-6 mr-3 text-korion-600" /> Paso 1: Tipo de Ubicación</h3>
                    <div id="config-step-1" className="grid grid-cols-2 gap-4 mb-8">
                        <button 
                            onClick={() => selectConfig('location', 'residencial', 150)} 
                            className={`p-5 rounded-xl border-2 transition-all ${config.location.option === 'residencial' ? 'active-config-card' : 'border-slate-200 hover:bg-slate-50'}`}
                        >
                            <Home className="w-8 h-8 mx-auto mb-2 text-korion-600" />
                            <p className="font-semibold text-korion-900">Residencial</p>
                        </button>
                        <button 
                            onClick={() => selectConfig('location', 'comercial', 300)} 
                            className={`p-5 rounded-xl border-2 transition-all ${config.location.option === 'comercial' ? 'active-config-card' : 'border-slate-200 hover:bg-slate-50'}`}
                        >
                            <Store className="w-8 h-8 mx-auto mb-2 text-korion-600" />
                            <p className="font-semibold text-korion-900">Comercial / Pyme</p>
                        </button>
                    </div>

                    {/* Paso 2: Nivel de Cobertura */}
                    <h3 className="text-2xl font-bold text-korion-900 mb-6 flex items-center"><Video className="w-6 h-6 mr-3 text-korion-600" /> Paso 2: Nivel de Cobertura</h3>
                    <div id="config-step-2" className="grid grid-cols-3 gap-4 mb-8">
                        <button onClick={() => selectConfig('coverage', 'basico', 0, 4)} className={`p-4 rounded-xl border-2 transition-all ${config.coverage.option === 'basico' ? 'active-config-card' : 'border-slate-200 hover:bg-slate-50'}`}>
                            <p className="font-semibold text-korion-900">Básico (4 Cámaras)</p>
                            <p className="text-sm text-slate-500">Puntos clave.</p>
                        </button>
                        <button onClick={() => selectConfig('coverage', 'medio', 0, 8)} className={`p-4 rounded-xl border-2 transition-all ${config.coverage.option === 'medio' ? 'active-config-card' : 'border-slate-200 hover:bg-slate-50'}`}>
                            <p className="font-semibold text-korion-900">Medio (8 Cámaras)</p>
                            <p className="text-sm text-slate-500">Perímetro y accesos.</p>
                        </button>
                        <button onClick={() => selectConfig('coverage', 'avanzado', 0, 16)} className={`p-4 rounded-xl border-2 transition-all ${config.coverage.option === 'avanzado' ? 'active-config-card' : 'border-slate-200 hover:bg-slate-50'}`}>
                            <p className="font-semibold text-korion-900">Avanzado (16+ Cámaras)</p>
                            <p className="text-sm text-slate-500">Control total.</p>
                        </button>
                    </div>

                    {/* Paso 3: Almacenamiento */}
                    <h3 className="text-2xl font-bold text-korion-900 mb-6 flex items-center"><Monitor className="w-6 h-6 mr-3 text-korion-600" /> Paso 3: Almacenamiento (Días)</h3>
                    <div id="config-step-3" className="grid grid-cols-3 gap-4 mb-10">
                        <button onClick={() => selectConfig('storage', '7', 50)} className={`p-4 rounded-xl border-2 transition-all ${config.storage.option === '7' ? 'active-config-card' : 'border-slate-200 hover:bg-slate-50'}`}>
                            <p className="font-semibold text-korion-900">7 Días</p>
                            <p className="text-sm text-slate-500">HDD Básico</p>
                        </button>
                        <button onClick={() => selectConfig('storage', '15', 100)} className={`p-4 rounded-xl border-2 transition-all ${config.storage.option === '15' ? 'active-config-card' : 'border-slate-200 hover:bg-slate-50'}`}>
                            <p className="font-semibold text-korion-900">15 Días</p>
                            <p className="text-sm text-slate-500">HDD Intermedio</p>
                        </button>
                        <button onClick={() => selectConfig('storage', '30', 200)} className={`p-4 rounded-xl border-2 transition-all ${config.storage.option === '30' ? 'active-config-card' : 'border-slate-200 hover:bg-slate-50'}`}>
                            <p className="font-semibold text-korion-900">30 Días</p>
                            <p className="text-sm text-slate-500">HDD Profesional</p>
                        </button>
                    </div>

                    {/* Resultado */}
                    <div className="border-t border-slate-200 pt-6">
                        <h4 className="text-xl font-bold text-korion-900 mb-4">Cotización Preliminar</h4>
                        <div className="flex justify-between items-center bg-korion-50 p-4 rounded-lg mb-4">
                            <p className="font-bold text-lg text-korion-900">Costo Estimado de Equipos:</p>
                            <p id="config-cost" className="font-extrabold text-2xl text-korion-600">US ${finalEstimate.toLocaleString()}</p>
                        </div>
                        <p id="config-details" className="text-sm text-slate-600 mb-6">
                            {isComplete ? `Cámaras: ${config.coverage.cameras} (${config.coverage.option}), Almacenamiento: ${config.storage.option} días.` : 'Selecciona todas las opciones para ver un estimado.'}
                        </p>
                        
                        <button 
                            onClick={sendConfigQuote} 
                            disabled={!isComplete} 
                            className={`w-full text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${isComplete ? 'bg-korion-600 hover:bg-korion-700' : 'bg-slate-400 cursor-not-allowed'}`}
                        >
                            <MessageCircle className="w-5 h-5" /> Solicitar Cotización Detallada
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Configurator;
import React from 'react';
import { Link } from 'react-router-dom';
import { Factory, Store, Home, Truck, MessageCircle } from 'lucide-react';

const Sectors = () => {
    // Datos de los sectores
    const sectorsData = [
        { 
            id: 'industria', 
            name: 'Industria y Manufactura', 
            icon: <Factory size={40} />, 
            description: 'Automatización con PLC, sistemas de control de acceso para empleados y videovigilancia de alta resolución para líneas de producción.',
            buttonText: 'Cotizar para Industria'
        },
        { 
            id: 'comercio', 
            name: 'Comercio y Retail', 
            icon: <Store size={40} />, 
            description: 'Sistemas de turnomáticos para gestión de filas, CCTV para prevención de pérdidas y software POS/inventario a medida.',
            buttonText: 'Cotizar para Comercio'
        },
        { 
            id: 'residencial', 
            name: 'Residencial y Hogar', 
            icon: <Home size={40} />, 
            description: 'Domótica, motores para portones, intercomunicadores, cercas eléctricas y videoporteros para la seguridad familiar.',
            buttonText: 'Cotizar para Residencial'
        },
        { 
            id: 'logistica', 
            name: 'Logística y Transporte', 
            icon: <Truck size={40} />, 
            description: 'Soluciones Korion Tracker para gestión de flotas, control de combustible y sistemas de control de acceso vehicular en depósitos.',
            buttonText: 'Cotizar para Logística'
        },
    ];

    return (
        <section id="sectors" className="fade-in bg-slate-50 min-h-screen">
            
            {/* --- Header de la página --- */}
            <div className="bg-korion-900 text-white py-16 pt-32">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-4">Soluciones por Sector</h2>
                    <p className="text-xl text-slate-300">Encuentra las soluciones tecnológicas diseñadas para tu industria.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                 
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {sectorsData.map(sector => (
                        <div key={sector.id} className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 flex flex-col items-start text-left">
                            <div className="w-16 h-16 bg-korion-100 rounded-full flex items-center justify-center text-korion-600 mb-6 group-hover:bg-korion-600 group-hover:text-white transition-colors">
                                {sector.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-korion-900 mb-3">{sector.name}</h3>
                            <p className="text-slate-600 text-base mb-6 flex-grow">{sector.description}</p>
                            
                            <a 
                                href="https://wa.me/18499195711" 
                                target="_blank" 
                                className="inline-flex items-center px-6 py-3 border border-korion-600 text-korion-600 rounded-lg font-semibold hover:bg-korion-600 hover:text-white transition-colors mt-auto"
                            >
                                <MessageCircle className="w-5 h-5 mr-2" /> {sector.buttonText}
                            </a>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Sectors;

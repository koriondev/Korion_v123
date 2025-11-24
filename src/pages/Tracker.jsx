import React from 'react';
import { useCart } from '../context/CartContext';
import { LogIn, MapPin, Truck, BatteryCharging, Camera, Plus } from 'lucide-react';

const Tracker = () => {
    const { addToCart } = useCart();

    // Datos estáticos para los planes de suscripción
    const PLANS = [
        { id: 'PLAN-P', name: 'Personal', price: 250, desc: 'Para proteger tu vehículo personal.', period: '/año', isFeatured: false, buttonText: 'Solicitar' },
        { id: 'PLAN-F', name: 'Dealer / Flota', price: 6000, desc: 'Paquete integral para administración de flotas pequeñas (hasta 25 vehículos).', period: '/año', isFeatured: true, buttonText: 'Contratar' },
        { id: 'PLAN-C', name: 'Corporativo', price: 'A Medida', desc: 'Para grandes industrias y logística avanzada.', period: '', isFeatured: false, buttonText: 'Contactar' },
    ];

    // Datos estáticos para los dispositivos GPS
    const DEVICES = [
        { id: 'DEV-OBD', name: 'Localizador Básico (OBD)', price: 85, desc: 'Fácil instalación. Ideal para vehículos de bajo riesgo.', icon: <MapPin size={40} /> },
        { id: 'DEV-IND', name: 'Rastreador Industrial 4G', price: 150, desc: 'Batería de respaldo y resistente a vibraciones. Para flotas.', icon: <Truck size={40} /> },
        { id: 'DEV-FUEL', name: 'Sensor de Combustible', price: 90, desc: 'Monitoreo de nivel para evitar robos y medir consumo.', icon: <BatteryCharging size={40} /> },
        { id: 'DEV-DVR', name: 'Cámara DVR Móvil', price: 220, desc: 'Graba la cabina y el exterior, integrada con la plataforma.', icon: <Camera size={40} /> },
    ];

    return (
        // CAMBIO CLAVE: Usamos bg-gray-900 para que contraste con el bg-korion-900 del footer.
        <section id="tracker" className="fade-in bg-gray-900 text-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-32">
                
                {/* === PLANES DE RASTREO GPS === */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">Planes de Rastreo GPS</h2>
                    <p className="text-slate-400">Selecciona el plan ideal para tu vehículo o flota.</p>
                    <div className="mt-8">
                        <a href="https://tracker.korion.do" target="_blank" className="inline-flex items-center px-6 py-3 border border-slate-600 rounded-lg text-white hover:bg-korion-600 hover:border-korion-600 transition-colors">
                            <LogIn size={20} className="mr-2" /> Ir a la Plataforma
                        </a>
                    </div>
                </div>

                {/* Grid de Planes */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-24">
                    {PLANS.map(plan => (
                        <div 
                            key={plan.id}
                            className={`rounded-2xl p-8 border ${plan.isFeatured ? 'border-2 border-korion-500 transform scale-105 shadow-2xl bg-slate-800' : 'border-slate-700 bg-slate-800'}`}
                        >
                            <h4 className="text-xl font-bold text-white">{plan.name}</h4>
                            <div className={`my-4 text-4xl font-bold ${plan.isFeatured ? 'text-white' : 'text-korion-500'}`}>
                                {plan.price === 'A Medida' ? 'A Medida' : `$${plan.price.toLocaleString()}`}
                                {plan.period && <span className={`text-sm ${plan.isFeatured ? 'text-slate-300' : 'text-slate-400'}`}>{plan.period}</span>}
                            </div>
                            <p className={`text-sm mb-6 ${plan.isFeatured ? 'text-slate-200' : 'text-slate-400'}`}>{plan.desc}</p>
                            
                            {plan.id !== 'PLAN-C' ? (
                                <button 
                                    onClick={() => addToCart({ id: plan.id, name: `Plan GPS ${plan.name}`, price: plan.price, image: '' })} 
                                    className={`w-full py-2 rounded-lg font-bold transition-colors ${plan.isFeatured ? 'bg-korion-500 text-white hover:bg-korion-400' : 'border border-korion-500 text-korion-500 hover:bg-korion-500 hover:text-white'}`}
                                >
                                    {plan.buttonText}
                                </button>
                            ) : (
                                <a href="https://wa.me/18499195711" target="_blank"
                                    className="w-full py-2 rounded-lg font-bold transition-colors block text-center border border-korion-500 text-korion-500 hover:bg-korion-500 hover:text-white"
                                >
                                    {plan.buttonText}
                                </a>
                            )}
                        </div>
                    ))}
                </div>

                {/* === DISPOSITIVOS Y HARDWARE GPS === */}
                <div className="text-center mb-12 pt-12 border-t border-slate-800">
                    <h3 className="text-3xl font-bold text-white mb-2">Dispositivos y Hardware GPS</h3>
                    <p className="text-slate-400">Equipos homologados para la plataforma Korion Tracker.</p>
                </div>

                {/* Grid de Dispositivos */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                    {DEVICES.map(device => (
                        <div key={device.id} className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden group">
                            <div className="relative h-32 overflow-hidden bg-slate-700 flex items-center justify-center">
                                {device.icon}
                            </div>
                            <div className="p-4 flex flex-col flex-grow">
                                <h4 className="font-bold text-lg text-white mb-1">{device.name}</h4>
                                <p className="text-sm text-slate-400 mb-3 flex-grow">{device.desc}</p>
                                <div className="flex justify-between items-center pt-3 border-t border-slate-700">
                                    <span className="font-bold text-korion-500 text-xl">US ${device.price}</span>
                                    <button 
                                        onClick={() => addToCart({ id: device.id, name: device.name, price: device.price, image: '' })} 
                                        className="bg-korion-600 text-white p-2 rounded-full hover:bg-korion-700 active:scale-95 transition-all"
                                    >
                                        <Plus size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Tracker;
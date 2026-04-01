import React, { useEffect, useState } from 'react';
import {
    Info, Lock, KeyRound, User, UserPlus, ShieldAlert, Footprints,
    BedDouble, Utensils, Sun, Mic, Printer
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Protocolo = () => {
    const [currentDate, setCurrentDate] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        const today = new Date();
        setCurrentDate(today.toISOString().split('T')[0]);
    }, []);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-20">

            {/* Header / Encabezado */}
            <header className="bg-slate-900 text-white py-6">
                <div className="max-w-4xl mx-auto px-6 flex justify-between items-center">
                    <div>
                        <h1 className="text-xl md:text-2xl font-bold uppercase tracking-wide">Protocolo de Automatización</h1>
                        <p className="text-slate-400 text-xs md:text-sm mt-1">Versión Final - Residencia Inteligente</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">Integradores Certificados</p>
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-6 py-8 space-y-8">

                {/* User Info */}
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg shadow-sm section-card">
                    <p className="text-sm text-blue-800">
                        Bienvenido, <strong>{user?.name}</strong> ({user?.email})
                    </p>
                </div>

                {/* Datos Generales */}
                <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 section-card card-accent border-t-4 border-t-blue-600">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-600 mb-1">Familia / Proyecto</label>
                            <input type="text" placeholder="Ej: Familia Pérez" className="w-full border-b-2 border-slate-200 py-2 focus:outline-none focus:border-blue-600 transition-colors bg-transparent" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-600 mb-1">Fecha</label>
                            <input type="date" value={currentDate} onChange={(e) => setCurrentDate(e.target.value)} className="w-full border-b-2 border-slate-200 py-2 focus:outline-none focus:border-blue-600 transition-colors bg-transparent" />
                        </div>
                    </div>
                </div>

                {/* NOTAS IMPORTANTES */}
                <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg shadow-sm section-card">
                    <div className="flex items-start">
                        <Info className="text-blue-600 w-6 h-6 mr-3 mt-1" />
                        <div>
                            <h2 className="text-blue-900 font-bold text-lg mb-2">NOTAS IMPORTANTES PARA EL CLIENTE</h2>
                            <ul className="list-disc ml-4 space-y-2 text-sm text-blue-800">
                                <li><strong>Fase de Aprendizaje Mutuo:</strong> Durante las primeras 2 a 3 semanas, el sistema estará en "período de adaptación". Usted aprenderá los comandos y la casa "aprenderá" sus rutinas para ajustar sensores.</li>
                                <li><strong>Seguridad y Credenciales:</strong> Al finalizar la instalación, se le entregará un <strong>Manual de Uso Físico y Digital</strong>. En él encontrará <strong>ejemplos de uso, explicaciones detalladas</strong>, todas las contraseñas, usuarios y métodos para cambiarlos usted misma. No es necesario memorizar nada ahora.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* 1. GESTIÓN DE ACCESOS */}
                <section className="section-card">
                    <div className="flex items-center space-x-2 mb-4 p-2 rounded text-slate-800 border-b-2 border-blue-200">
                        <Lock className="w-6 h-6 text-blue-600" />
                        <h2 className="text-xl font-bold">1. Gestión de Accesos y Seguridad</h2>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
                        <div className="flex items-center justify-between mb-6 bg-slate-50 p-3 rounded border border-slate-200">
                            <div className="flex items-center space-x-2 text-slate-600">
                                <KeyRound className="w-4 h-4" />
                                <span className="text-xs font-semibold uppercase tracking-wider">Requisito de Seguridad</span>
                            </div>
                            <p className="text-xs text-slate-500 italic">8 caracteres, letras y números, 1 Mayúscula (Ej: Casa2026).</p>
                        </div>

                        <h3 className="font-bold text-slate-800 mb-4 text-sm uppercase tracking-wide">1.1. Usuarios del Sistema</h3>

                        {/* Diseño de Tarjetas para Usuarios */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            {/* Card Admin 1 */}
                            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 hover:shadow-md transition-shadow relative overflow-hidden group">
                                <div className="absolute top-0 right-0 bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-bl-lg border-l border-b border-blue-200">ADMIN 1</div>
                                <div className="flex items-center mb-4">
                                    <div className="bg-white p-2 rounded-full border border-slate-200 mr-3">
                                        <User className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <span className="text-sm font-semibold text-slate-600">Credencial Principal</span>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Nombre de Usuario</label>
                                        <input type="text" className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none" placeholder="Escribir aquí..." />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">PIN de Acceso</label>
                                        <input type="text" className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none" placeholder="********" />
                                    </div>
                                </div>
                            </div>

                            {/* Card Admin 2 */}
                            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 hover:shadow-md transition-shadow relative overflow-hidden group">
                                <div className="absolute top-0 right-0 bg-slate-200 text-slate-600 text-xs font-bold px-2 py-1 rounded-bl-lg border-l border-b border-slate-300">ADMIN 2</div>
                                <div className="flex items-center mb-4">
                                    <div className="bg-white p-2 rounded-full border border-slate-200 mr-3">
                                        <UserPlus className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <span className="text-sm font-semibold text-slate-600">Credencial Secundaria</span>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Nombre de Usuario</label>
                                        <input type="text" className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none" placeholder="Escribir aquí..." />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">PIN de Acceso</label>
                                        <input type="text" className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none" placeholder="********" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-start bg-slate-100 p-4 rounded-lg border border-slate-200">
                            <ShieldAlert className="w-5 h-5 text-slate-600 mr-3 mt-1" />
                            <div className="w-full">
                                <h3 className="font-bold text-slate-800 text-sm mb-2 uppercase">1.2. Closet de Seguridad (Baño Principal)</h3>
                                <div className="flex items-center">
                                    <label className="text-sm font-bold text-slate-600 mr-4 whitespace-nowrap">Pin de puerta del closet:</label>
                                    <input type="text" className="flex-1 bg-white border border-slate-300 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none" placeholder="********" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. LÓGICA GLOBAL */}
                <section className="section-card">
                    <div className="flex items-center space-x-2 mb-4 p-2 rounded text-slate-800 border-b-2 border-blue-200">
                        <Footprints className="w-6 h-6 text-blue-600" />
                        <h2 className="text-xl font-bold">2. Lógica Global: "Iluminación de Seguimiento"</h2>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
                        <p className="mb-4 text-sm">Esta lógica aplica en toda la casa. Las luces le siguen y se apagan solas al dejar la zona.</p>

                        <div className="space-y-3">
                            <label className="cursor-pointer block">
                                <input type="radio" name="logic_global" className="hidden custom-radio peer" />
                                <div className="border p-4 rounded-lg flex items-center transition-all hover:bg-slate-50 peer-checked:border-blue-600 peer-checked:bg-blue-50 peer-checked:text-blue-800">
                                    <div className="w-5 h-5 rounded-full border border-slate-300 mr-3 flex items-center justify-center check-circle peer-checked:bg-blue-600 peer-checked:border-blue-600"></div>
                                    <span className="font-medium">Acepto la lógica de seguimiento (Recomendado)</span>
                                </div>
                            </label>
                            <label className="cursor-pointer block">
                                <input type="radio" name="logic_global" className="hidden custom-radio peer" />
                                <div className="border p-4 rounded-lg flex items-center transition-all hover:bg-slate-50 peer-checked:border-blue-600 peer-checked:bg-blue-50 peer-checked:text-blue-800">
                                    <div className="w-5 h-5 rounded-full border border-slate-300 mr-3 flex items-center justify-center check-circle peer-checked:bg-blue-600 peer-checked:border-blue-600"></div>
                                    <span className="font-medium">Prefiero control manual (Interruptor o Voz únicamente)</span>
                                </div>
                            </label>
                        </div>
                    </div>
                </section>

                {/* ZONA 1 */}
                <section className="section-card">
                    <div className="flex items-center space-x-2 mb-4 p-2 rounded text-slate-800 border-b-2 border-blue-200">
                        <BedDouble className="w-6 h-6 text-blue-600" />
                        <h2 className="text-xl font-bold">ZONA 1: NIVEL 2 (Área Privada)</h2>
                    </div>

                    <div className="space-y-6">
                        {/* 1.1 Baño Principal */}
                        <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 card-accent border-t-4 border-t-blue-600">
                            <h3 className="font-bold text-lg text-slate-800 mb-4 border-b pb-2">1.1. Baño Principal</h3>

                            <div className="mb-4">
                                <h4 className="font-semibold text-slate-700 mb-2">A. El Sanitario</h4>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <label className="flex items-center"><input type="radio" name="bath_wc" className="mr-2 accent-blue-600" /> Automático (Sensor)</label>
                                    <label className="flex items-center"><input type="radio" name="bath_wc" className="mr-2 accent-blue-600" /> Comando de Voz</label>
                                </div>
                            </div>

                            <div className="mb-4">
                                <h4 className="font-semibold text-slate-700 mb-2">B. Zona Lavamanos (Al entrar)</h4>
                                <div className="grid grid-cols-2 gap-2">
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 rounded accent-blue-600" /> Luz Espejo</label>
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 rounded accent-blue-600" /> Luz Lavamanos Techo</label>
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 rounded accent-blue-600" /> Luz Fuerte Central</label>
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 rounded accent-blue-600" /> Luz Ventanal</label>
                                    <label className="flex items-center col-span-2 text-slate-600"><input type="checkbox" className="mr-2 rounded accent-blue-600" /> Solo por Voz ("Alexa, enciende el espejo")</label>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-semibold text-slate-700 mb-2">C. Escena "Tina / Relax"</h4>
                                <div className="grid grid-cols-2 gap-2">
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 rounded accent-blue-600" /> Luz Tina</label>
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 rounded accent-blue-600" /> Luz Estante Tina</label>
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 rounded accent-blue-600" /> Luz Estante Ducha</label>
                                    <label className="flex items-center col-span-2 text-slate-600"><input type="checkbox" className="mr-2 rounded accent-blue-600" /> Solo por Voz ("Alexa, modo Spa")</label>
                                </div>
                            </div>
                        </div>

                        {/* 1.2 Habitación Principal */}
                        <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 card-accent border-t-4 border-t-blue-600">
                            <h3 className="font-bold text-lg text-slate-800 mb-4 border-b pb-2">1.2. Habitación Principal</h3>

                            <div className="mb-4">
                                <h4 className="font-semibold text-slate-700 mb-2">A. Cortinas</h4>
                                <div className="space-y-2">
                                    <label className="flex items-center">
                                        <input type="radio" name="master_curtains" className="mr-2 accent-blue-600" />
                                        <span className="mr-2">Automático:</span>
                                        <input type="text" placeholder="00:00 AM" className="border-b w-16 text-center text-sm" /> abrir /
                                        <input type="text" placeholder="00:00 PM" className="border-b w-16 text-center text-sm ml-1" /> cerrar.
                                    </label>
                                    <label className="flex items-center"><input type="radio" name="master_curtains" className="mr-2 accent-blue-600" /> Por Voz</label>
                                    <label className="flex items-center"><input type="radio" name="master_curtains" className="mr-2 accent-blue-600" /> Híbrido</label>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <h4 className="font-semibold text-slate-700 mb-2">B. Brazo TV & Cortinas</h4>
                                    <label className="flex items-center mb-1 text-sm"><input type="radio" name="master_tv" className="mr-2 accent-blue-600" /> Auto (TV ON)</label>
                                    <label className="flex items-center text-sm"><input type="radio" name="master_tv" className="mr-2 accent-blue-600" /> Por Voz</label>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-700 mb-2">C. Balcón</h4>
                                    <label className="flex items-center mb-1 text-sm"><input type="radio" name="master_balcony" className="mr-2 accent-blue-600" /> Auto (Puerta+Noche)</label>
                                    <label className="flex items-center text-sm"><input type="radio" name="master_balcony" className="mr-2 accent-blue-600" /> Solo Voz</label>
                                </div>
                            </div>
                        </div>

                        {/* 1.3 & 1.4 HABITACIONES DE NIÑOS (SEPARADAS) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Habitación Niño A */}
                            <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 card-accent border-t-4 border-t-blue-600 relative overflow-hidden">
                                <div className="absolute top-0 left-0 bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-br-lg border-r border-b border-blue-200">NIÑOS HAB. A</div>
                                <h3 className="font-bold text-lg text-slate-800 mb-4 mt-4 border-b pb-2">1.3. Habitación A</h3>

                                <div className="space-y-4">
                                    <div>
                                        <h5 className="text-xs font-bold uppercase text-slate-500 mb-1">Tipo de Sensor</h5>
                                        <input type="text" placeholder="Ej: Cámara o PIR" className="w-full border-b border-slate-300 text-sm py-1 mb-2" />
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-bold text-slate-600">A. Luz Armario</h5>
                                        <div className="text-sm space-y-1">
                                            <label className="block"><input type="radio" name="kidA_closet" className="mr-1 accent-blue-600" /> Automático</label>
                                            <label className="block"><input type="radio" name="kidA_closet" className="mr-1 accent-blue-600" /> Manual/Voz</label>
                                        </div>
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-bold text-slate-600">B. Cortinas</h5>
                                        <div className="text-sm space-y-1">
                                            <label className="block"><input type="radio" name="kidA_curtains" className="mr-1 accent-blue-600" /> 7:00 AM (Sol)</label>
                                            <label className="block"><input type="radio" name="kidA_curtains" className="mr-1 accent-blue-600" /> Manual</label>
                                        </div>
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-bold text-slate-600">C. Iluminación</h5>
                                        <div className="text-sm space-y-1">
                                            <label className="block"><input type="radio" name="kidA_mode" className="mr-1 accent-blue-600" /> Modo Juego</label>
                                            <label className="block"><input type="radio" name="kidA_mode" className="mr-1 accent-blue-600" /> Modo Noche (Off)</label>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Habitación Niño B */}
                            <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 card-accent border-t-4 border-t-blue-600 relative overflow-hidden">
                                <div className="absolute top-0 left-0 bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-br-lg border-r border-b border-blue-200">NIÑOS HAB. B</div>
                                <h3 className="font-bold text-lg text-slate-800 mb-4 mt-4 border-b pb-2">1.4. Habitación B</h3>

                                <div className="space-y-4">
                                    <div>
                                        <h5 className="text-xs font-bold uppercase text-slate-500 mb-1">Tipo de Sensor</h5>
                                        <input type="text" placeholder="Ej: Sensor Puerta" className="w-full border-b border-slate-300 text-sm py-1 mb-2" />
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-bold text-slate-600">A. Luz Armario</h5>
                                        <div className="text-sm space-y-1">
                                            <label className="block"><input type="radio" name="kidB_closet" className="mr-1 accent-blue-600" /> Automático</label>
                                            <label className="block"><input type="radio" name="kidB_closet" className="mr-1 accent-blue-600" /> Manual/Voz</label>
                                        </div>
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-bold text-slate-600">B. Cortinas</h5>
                                        <div className="text-sm space-y-1">
                                            <label className="block"><input type="radio" name="kidB_curtains" className="mr-1 accent-blue-600" /> 7:00 AM (Sol)</label>
                                            <label className="block"><input type="radio" name="kidB_curtains" className="mr-1 accent-blue-600" /> Manual</label>
                                        </div>
                                    </div>
                                    <div>
                                        <h5 className="text-sm font-bold text-slate-600">C. Iluminación</h5>
                                        <div className="text-sm space-y-1">
                                            <label className="block"><input type="radio" name="kidB_mode" className="mr-1 accent-blue-600" /> Modo Juego</label>
                                            <label className="block"><input type="radio" name="kidB_mode" className="mr-1 accent-blue-600" /> Modo Noche (Off)</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Pasillo */}
                        <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 card-accent border-t-4 border-t-blue-600">
                            <h3 className="font-bold text-lg text-slate-800 mb-4 border-b pb-2">1.5. Pasillo y Sala 2</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <h5 className="text-sm font-bold text-slate-600">A. Tránsito Nocturno</h5>
                                    <div className="text-sm space-y-1">
                                        <label className="block"><input type="radio" name="hall_transit" className="mr-1 accent-blue-600" /> Seguimiento (Pasillo + Sala)</label>
                                        <label className="block"><input type="radio" name="hall_transit" className="mr-1 accent-blue-600" /> Solo Pasillo</label>
                                    </div>
                                </div>
                                <div>
                                    <h5 className="text-sm font-bold text-slate-600">B. Cortinas Sala 2</h5>
                                    <div className="text-sm space-y-1">
                                        <label className="block"><input type="radio" name="hall_curtains" className="mr-1 accent-blue-600" /> Auto (Cerrar atardecer)</label>
                                        <label className="block"><input type="radio" name="hall_curtains" className="mr-1 accent-blue-600" /> Por Voz</label>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </section>

                {/* ZONA 2 */}
                <section className="section-card">
                    <div className="flex items-center space-x-2 mb-4 p-2 rounded text-slate-800 border-b-2 border-blue-200">
                        <Utensils className="w-6 h-6 text-blue-600" />
                        <h2 className="text-xl font-bold">ZONA 2: NIVEL 1 (Área Social)</h2>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 space-y-6">

                        {/* Escalera y Cocina */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4 border-b">
                            <div>
                                <h4 className="font-semibold text-slate-700 mb-2">2.1. Escalera (Movimiento)</h4>
                                <p className="text-xs text-slate-500 mb-2 italic">Hardware: Luz Central y Luz Fuerte (No hay escalones).</p>
                                <div className="space-y-1">
                                    <label className="flex items-center mb-1 text-sm"><input type="radio" name="stairs" className="mr-2 accent-blue-600" /> <strong>Modo Completo:</strong> Encender Central + Fuerte</label>
                                    <label className="flex items-center mb-1 text-sm"><input type="radio" name="stairs" className="mr-2 accent-blue-600" /> <strong>Solo Central:</strong> (Más suave)</label>
                                    <label className="flex items-center text-sm"><input type="radio" name="stairs" className="mr-2 accent-blue-600" /> <strong>Solo Fuerte:</strong> (Iluminación máxima)</label>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-700 mb-2">2.2. Cocina Fría (Al entrar)</h4>
                                <div className="space-y-1">
                                    <label className="flex items-center mb-1 text-sm"><input type="radio" name="kitchen" className="mr-2 accent-blue-600" /> Meseta + Suave</label>
                                    <label className="flex items-center mb-1 text-sm"><input type="radio" name="kitchen" className="mr-2 accent-blue-600" /> Todas (Fuerte+Suave+Meseta)</label>
                                    <label className="flex items-center text-sm"><input type="radio" name="kitchen" className="mr-2 accent-blue-600" /> Nada (Manual/Voz)</label>
                                </div>
                            </div>
                        </div>

                        {/* Comedor y Sala TV */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4 border-b">
                            <div>
                                <h4 className="font-semibold text-slate-700 mb-2">2.3. Comedor (Escena Cena)</h4>
                                <label className="flex items-center mb-1 text-sm"><input type="radio" name="dining" className="mr-2 accent-blue-600" /> Auto (Detectar sentados)</label>
                                <label className="flex items-center text-sm"><input type="radio" name="dining" className="mr-2 accent-blue-600" /> Voz ("Hora de comer")</label>
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-700 mb-2">2.4. Sala TV (MODO CINE)</h4>
                                <p className="text-xs text-slate-500 mb-1">Cierra cortinas, apaga Fuerte, Aire 21°C.</p>
                                <label className="flex items-center mb-1 text-sm"><input type="radio" name="tvroom" className="mr-2 accent-blue-600" /> Voz ("Vamos a ver una peli")</label>
                                <label className="flex items-center mb-1 text-sm"><input type="radio" name="tvroom" className="mr-2 accent-blue-600" /> Auto (Al encender TV)</label>
                                <label className="flex items-center text-sm"><input type="radio" name="tvroom" className="mr-2 accent-blue-600" /> Manual (App)</label>
                            </div>
                        </div>

                        {/* Sala Principal */}
                        <div>
                            <h4 className="font-semibold text-slate-700 mb-2">2.5. Sala Principal (Recepción)</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs font-bold text-slate-500 mb-1">Bienvenida</p>
                                    <label className="flex items-center mb-1 text-sm"><input type="radio" name="living_welcome" className="mr-2 accent-blue-600" /> Auto (Puerta/Parqueo)</label>
                                    <label className="flex items-center text-sm"><input type="radio" name="living_welcome" className="mr-2 accent-blue-600" /> Voz ("Alexa, llegué")</label>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-500 mb-1">Chimenea</p>
                                    <label className="flex items-center mb-1 text-sm"><input type="radio" name="living_fire" className="mr-2 accent-blue-600" /> Escena (Con luces visita)</label>
                                    <label className="flex items-center text-sm"><input type="radio" name="living_fire" className="mr-2 accent-blue-600" /> Voz ("Enciende chimenea")</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ZONA 3: EXTERIORES */}
                <section className="section-card">
                    <div className="flex items-center space-x-2 mb-4 p-2 rounded text-slate-800 border-b-2 border-blue-200">
                        <Sun className="w-6 h-6 text-blue-600" />
                        <h2 className="text-xl font-bold">ZONA 3: EXTERIORES Y APARCADO</h2>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <h4 className="font-semibold text-slate-700 mb-2">3.1. Garage</h4>
                                <label className="flex items-center mb-2 text-sm"><input type="radio" name="garage" className="mr-2 accent-blue-600" /> <strong>Detección Coche:</strong> (Antes de bajar)</label>
                                <label className="flex items-center text-sm"><input type="radio" name="garage" className="mr-2 accent-blue-600" /> <strong>Movimiento:</strong> (Al bajar y caminar)</label>
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-700 mb-2">3.2. Piscina (Luces Fijas)</h4>
                                <label className="flex items-center mb-2 text-sm"><input type="radio" name="pool" className="mr-2 accent-blue-600" /> Horario (Anochecer - 12AM)</label>
                                <label className="flex items-center text-sm"><input type="radio" name="pool" className="mr-2 accent-blue-600" /> Voz ("Enciende piscina")</label>
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-700 mb-2">Cascada</h4>
                                <label className="flex items-center mb-2 text-sm"><input type="radio" name="waterfall" className="mr-2 accent-blue-600" /> Presencia en Patio</label>
                                <label className="flex items-center text-sm"><input type="radio" name="waterfall" className="mr-2 accent-blue-600" /> Voz ("Prende cascada")</label>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ALEXA NOTIFICACIONES */}
                <section className="section-card">
                    <div className="flex items-center space-x-2 mb-4 p-2 rounded text-slate-800 border-b-2 border-blue-200">
                        <Mic className="w-6 h-6 text-blue-600" />
                        <h2 className="text-xl font-bold">NOTIFICACIONES Y ALEXA</h2>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
                        <p className="text-sm text-slate-500 mb-4">Seleccione qué quiere escuchar por los altavoces de la casa.</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h5 className="font-bold text-slate-700 mb-2">Avisos de Seguridad</h5>
                                <div className="space-y-2">
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 accent-blue-600" /> Movimiento en piscina (Madrugada)</label>
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 accent-blue-600" /> Puerta balcón abierta (Con aire ON)</label>
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 accent-blue-600" /> Portón aparcado abierto</label>
                                </div>
                            </div>
                            <div>
                                <h5 className="font-bold text-slate-700 mb-2">Avisos de Estado</h5>
                                <div className="space-y-2">
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 accent-blue-600" /> Bienvenida a casa</label>
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 accent-blue-600" /> Alerta Bomba agua (Fuga)</label>
                                    <label className="flex items-center"><input type="checkbox" className="mr-2 accent-blue-600" /> "Modo Cine Activado"</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FIRMA */}
                <div className="mt-12 pt-8 border-t-2 border-slate-300 section-card">
                    <p className="text-center text-sm text-slate-500 mb-12">Con esta firma programaremos las automatizaciones según lo seleccionado.</p>

                    <div className="flex justify-center">
                        <div className="text-center w-64">
                            <div className="border-b-2 border-slate-800 mb-2 h-8"></div>
                            <p className="font-bold text-slate-800">Firma de Conformidad</p>
                            <p className="text-xs text-slate-500">Cliente / Propietario</p>
                        </div>
                    </div>
                </div>

            </main>

            {/* Botón flotante para imprimir */}
            <div className="fixed bottom-6 right-6 print:hidden">
                <button onClick={handlePrint} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full shadow-lg flex items-center transition-transform hover:scale-105">
                    <Printer className="w-5 h-5 mr-2" />
                    Imprimir / Guardar PDF
                </button>
            </div>

        </div>
    );
};

export default Protocolo;

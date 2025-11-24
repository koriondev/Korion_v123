import React from 'react';
import { Target, Eye, Award, TrendingUp } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="fade-in bg-slate-50 min-h-screen">
            
            {/* --- Header de la página --- */}
            <div className="bg-korion-900 text-white py-16 pt-32">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-4">Resumen Ejecutivo: Korion Technology SRL</h2>
                    <p className="text-xl text-slate-300">Liderazgo, Estrategia y Compromiso con el Caribe.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                 
                {/* --- MISION & VISION & VALORES --- */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    
                    {/* Misión */}
                    <div className="p-6 rounded-xl bg-korion-50 border border-korion-100 shadow-sm">
                        <Target className="w-8 h-8 text-korion-600 mb-3" />
                        <h3 className="text-xl font-bold text-korion-900 mb-2">Nuestra Misión</h3>
                        <p className="text-sm text-slate-600">Transformar la manera en que empresas e individuos operan, automatizan y crecen, mediante soluciones tecnológicas inteligentes, escalables y personalizadas, que integran innovación, conectividad y eficiencia.</p>
                    </div>
                    
                    {/* Visión */}
                    <div className="p-6 rounded-xl bg-korion-50 border border-korion-100 shadow-sm">
                        <Eye className="w-8 h-8 text-korion-600 mb-3" />
                        <h3 className="text-xl font-bold text-korion-900 mb-2">Nuestra Visión</h3>
                        <p className="text-sm text-slate-600">Ser la empresa tecnológica referente en la República Dominicana y la región del Caribe, reconocida por su capacidad de innovación aplicada, por empoderar negocios con automatización + IA + multicanalidad, y por entregar soluciones de alto impacto que transforman industrias.</p>
                    </div>
                    
                    {/* Valores */}
                    <div className="p-6 rounded-xl bg-korion-50 border border-korion-100 shadow-sm">
                        <Award className="w-8 h-8 text-korion-600 mb-3" />
                        <h3 className="text-xl font-bold text-korion-900 mb-2">Valores Fundamentales</h3>
                        <ul className="text-sm text-slate-600 space-y-1 mt-2 list-disc list-inside">
                            <li><span className="font-bold">Innovación:</span> Buscar nuevas formas de resolver problemas.</li>
                            <li><span className="font-bold">Escalabilidad:</span> Diseñar soluciones que crecen con el cliente.</li>
                            <li><span className="font-bold">Integridad:</span> Actuar con ética y transparencia.</li>
                            <li><span className="font-bold">Colaboración:</span> Trabajar junto al cliente.</li>
                        </ul>
                    </div>
                </div>

                {/* --- METAS ESTRATÉGICAS --- */}
                <div className="bg-slate-100 p-8 rounded-2xl shadow-inner border border-slate-200 mb-16">
                    <h3 className="text-2xl font-bold text-korion-900 mb-4 flex items-center">
                        <TrendingUp className="w-6 h-6 mr-3 text-korion-600" /> Metas Estratégicas
                    </h3>
                    <p className="text-lg text-slate-700 mb-6">Nuestros objetivos nos impulsan a ir más allá del servicio básico para convertirnos en un socio tecnológico indispensable para el crecimiento de nuestros clientes.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-200">
                            <p className="text-xl font-bold text-korion-600">1. Expansión Regional</p>
                            <p className="text-sm text-slate-600">Establecer operaciones directas en dos países clave del Caribe para 2026.</p>
                        </div>
                        <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-200">
                            <p className="text-xl font-bold text-korion-600">2. Liderazgo en IA/IoT</p>
                            <p className="text-sm text-slate-600">Aumentar la integración de Inteligencia Artificial en el 80% de las nuevas soluciones de domótica y seguridad.</p>
                        </div>
                    </div>
                </div>

                {/* --- EQUIPO FUNDADOR --- */}
                <div className="text-center mb-16">
                    <h3 className="text-3xl font-bold text-korion-900 mb-8 pt-6 border-t border-slate-200">Conoce al Equipo Fundador</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        
                        {/* Tarjeta 1: CEO */}
                        <div className="p-4 bg-white rounded-xl shadow-md border border-slate-100">
                            <div className="w-full h-32 bg-korion-600 rounded-xl mb-4 flex items-center justify-center text-white text-3xl font-bold">CEO</div>
                            <p className="font-bold text-korion-900">Miguel A. P.</p>
                            <p className="text-sm text-korion-600">CEO & Fundador</p>
                        </div>
                        
                        {/* Tarjeta 2: CTO */}
                        <div className="p-4 bg-white rounded-xl shadow-md border border-slate-100">
                            <div className="w-full h-32 bg-korion-900 rounded-xl mb-4 flex items-center justify-center text-white text-3xl font-bold">CTO</div>
                            <p className="font-bold text-korion-900">Ricardo F.</p>
                            <p className="text-sm text-korion-600">CTO & Líder de Software</p>
                        </div>
                        
                        {/* Tarjeta 3: Ventas */}
                        <div className="p-4 bg-white rounded-xl shadow-md border border-slate-100">
                            <div className="w-full h-32 bg-korion-600 rounded-xl mb-4 flex items-center justify-center text-white text-3xl font-bold">Ventas</div>
                            <p className="font-bold text-korion-900">Laura V.</p>
                            <p className="text-sm text-korion-600">Dir. de Ventas y Soporte</p>
                        </div>
                        
                        {/* Tarjeta 4: Operaciones */}
                        <div className="p-4 bg-white rounded-xl shadow-md border border-slate-100">
                            <div className="w-full h-32 bg-korion-900 rounded-xl mb-4 flex items-center justify-center text-white text-3xl font-bold">Operac</div>
                            <p className="font-bold text-korion-900">Andrés M.</p>
                            <p className="text-sm text-korion-600">Gerente de Operaciones</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;
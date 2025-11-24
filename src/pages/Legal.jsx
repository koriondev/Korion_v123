import React, { useState, useEffect } from 'react';
import { ChevronDown, Target, Award, TrendingUp, X, Target as TargetIcon, Eye, Check, X as XIcon, RotateCw, Cctv } from 'lucide-react';
// Nota: Aunque los iconos de Lucide se importan, los de las secciones de texto (dentro de legalContent) 
// usan HTML/data-lucide porque el contenido es texto crudo. Aquí usaremos componentes React para la navegación.

const legalContent = {
  faq: {
    title: "Preguntas Frecuentes (FAQ)",
    content: [
      {
        summary: "¿Qué tipo de garantía ofrecen en sus instalaciones?",
        details: "Ofrecemos 1 año de garantía en la mano de obra de todas las instalaciones, y la garantía de fábrica cubre los equipos (generalmente 1 a 3 años, dependiendo del producto)."
      },
      {
        summary: "¿Puedo integrar sus cámaras con sistemas de alarma existentes?",
        details: "Sí, nuestra especialidad es la integración. Trabajamos con plataformas abiertas (API) para garantizar la compatibilidad entre software y hardware de diferentes marcas."
      },
      {
        summary: "¿Cómo funciona el servicio Korion Tracker?",
        details: "Korion Tracker es un servicio de suscripción anual que incluye la instalación del dispositivo GPS, acceso a nuestra plataforma web/móvil para rastreo en tiempo real, reportes, y funciones de seguridad como el apagado remoto del motor."
      },
    ]
  },
  warranty: {
    title: "Garantía y Política de Devoluciones",
    details: `
      <p class="text-slate-600 mb-4"><strong>Garantía de Instalación:</strong> 12 meses. Cubre defectos en la mano de obra. No cubre daños por mal uso, fenómenos naturales, o manipulación por terceros.</p>
      <p class="text-slate-600 mb-4"><strong>Garantía de Equipos:</strong> Aplicada directamente por el fabricante (usualmente 1-3 años). Nosotros gestionamos el proceso de RMA.</p>
      <p class="text-slate-600"><strong>Devoluciones:</strong> Se aceptan devoluciones de equipos sin usar en su empaque original dentro de los 7 días posteriores a la compra, sujetas a un cargo de reposición del 15%.</p>
    `
  },
  terms: {
    title: "Términos de Instalación y Servicios GPS",
    details: `
      <p class="text-slate-600 mb-4"><strong>Términos de Instalación:</strong> El cliente debe garantizar el acceso seguro al área de trabajo. Los presupuestos cubren materiales estándar; cualquier trabajo adicional (ej. canalización compleja) será cotizado aparte.</p>
      <p class="text-slate-600 mb-4"><strong>Términos GPS (Korion Tracker):</strong> El contrato es anual y no reembolsable. La funcionalidad depende de la cobertura de red celular. La función de apagado remoto es solo para uso de emergencia y requiere confirmación de identidad.</p>
    `
  },
  privacy: {
    title: "Política de Privacidad",
    details: `
      <p class="text-slate-600 mb-4"><strong>Recolección de Datos:</strong> Recolectamos información personal (nombre, contacto) para la gestión de servicios y facturación. Los datos de rastreo (GPS) son estrictamente confidenciales y solo accesibles por el cliente y el personal autorizado de soporte.</p>
      <p class="text-slate-600"><strong>Uso de Datos:</strong> Nunca compartimos ni vendemos datos de clientes a terceros. Utilizamos medidas de seguridad avanzadas para proteger la información contra accesos no autorizados.</p>
    `
  }
};

const Legal = () => {
  const [activeTab, setActiveTab] = useState('faq');
  const content = legalContent[activeTab];

  return (
    <section id="legal" className="page-section fade-in bg-slate-50 min-h-screen">
      <div className="bg-korion-900 text-white pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Legal, Garantía y FAQ</h2>
          <p className="text-xl text-slate-300">Toda la información que necesitas para confiar en nuestros servicios.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row gap-8">

          {/* Sidebar Navigation */}
          <div className="md:w-1/3 flex-shrink-0">
            <nav className="sticky top-24 bg-white p-4 rounded-xl shadow-lg border border-slate-200 space-y-2">
              {Object.keys(legalContent).map((key) => (
                <button 
                  key={key}
                  onClick={() => setActiveTab(key)} 
                  className={`legal-nav-btn w-full text-left px-4 py-2 rounded-lg text-korion-900 hover:bg-slate-100 transition-colors ${activeTab === key ? 'active' : ''}`}
                >
                  {key === 'faq' ? 'Preguntas Frecuentes (FAQ)' : legalContent[key].title.replace(' y Política de Devoluciones', '').replace('Términos ', '')}
                </button>
              ))}
            </nav>
          </div>

          {/* Content Area */}
          <div className="md:w-2/3 bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
            <h3 className="text-2xl font-bold text-korion-900 mb-6">{content.title}</h3>

            {/* Render FAQ or general content */}
            {activeTab === 'faq' ? (
              <div className="space-y-4">
                {content.content.map((item, index) => (
                  <details 
                    key={index}
                    className="group bg-slate-50 p-4 rounded-lg border border-slate-200 open:border-korion-600 transition-all"
                  >
                    <summary className="flex justify-between items-center font-bold text-korion-900 cursor-pointer">
                      {item.summary}
                      <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
                    </summary>
                    <p className="pt-2 text-slate-600 text-sm">
                      {item.details}
                    </p>
                  </details>
                ))}
              </div>
            ) : (
              // Usamos dangerouslySetInnerHTML para renderizar el HTML crudo de las políticas
              <div className="text-slate-700" dangerouslySetInnerHTML={{ __html: content.details }} />
            )}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Legal;
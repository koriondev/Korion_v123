import React from 'react';
import { Shield, Lock, Eye, FileText, CheckCircle, Scale, MessageSquare, AlertCircle } from 'lucide-react';

const TermsAndCondition = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20">
      {/* Hero Section */}
      <div className="bg-korion-900 text-white py-16 mb-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-korion-600 rounded-2xl mb-6 shadow-lg shadow-korion-500/20">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Términos, Condiciones y Política de Privacidad</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Nuestra prioridad es la transparencia y la protección de su información en todos nuestros servicios, incluyendo nuestro ecosistema de WhatsApp.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
          
          {/* Navigation/Index */}
          <div className="p-8 bg-slate-50 border-b border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-korion-600" />
              Contenido de esta página
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a href="#privacy" className="flex items-center p-3 bg-white rounded-xl border border-slate-200 hover:border-korion-600 hover:shadow-md transition-all text-slate-600 hover:text-korion-900">
                <Lock className="w-4 h-4 mr-2" />
                Política de Privacidad (WhatsApp)
              </a>
              <a href="#terms" className="flex items-center p-3 bg-white rounded-xl border border-slate-200 hover:border-korion-600 hover:shadow-md transition-all text-slate-600 hover:text-korion-900">
                <Scale className="w-4 h-4 mr-2" />
                Términos de Uso del Servicio
              </a>
            </div>
          </div>

          <div className="p-8 md:p-12 space-y-12">
            
            {/* Section: Privacy Policy */}
            <section id="privacy" className="scroll-mt-24">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mr-4">
                  <Eye className="text-blue-600 w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Política de Privacidad de Datos</h2>
              </div>
              
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-6">
                <p>
                  En <strong>Korion Technology SRL</strong> ("nosotros", "nuestro"), nos comprometemos seriamente a proteger su privacidad. Esta Política explica cómo tratamos la información personal cuando utiliza nuestras plataformas, específicamente nuestro bot de asistencia basado en <strong>WhatsApp Cloud API</strong> de Meta.
                </p>

                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex items-start">
                  <AlertCircle className="w-6 h-6 text-amber-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-amber-900 mb-2">Aviso sobre Meta y WhatsApp</h4>
                    <p className="text-sm text-amber-800">
                      Al interactuar con nuestro bot, usted reconoce que sus datos son procesados a través de la infraestructura de Meta (WhatsApp Business Platform). Meta actúa como procesador de datos y sus propias políticas de privacidad también aplican para el transporte de la información.
                    </p>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mt-8">1. Datos que Recolectamos</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Número de Teléfono:</strong> Utilizado como identificador principal para la comunicación.</li>
                  <li><strong>Nombre de Perfil de WhatsApp:</strong> Proporcionado automáticamente por la plataforma para personalizar la atención.</li>
                  <li><strong>Contenido de los Mensajes:</strong> Almacenamos el historial de interacción para brindar continuidad en el soporte y mejorar nuestras respuestas.</li>
                  <li><strong>Metadatos:</strong> Fecha y hora de los mensajes y estado de entrega.</li>
                </ul>

                <h3 className="text-xl font-bold text-slate-900 mt-8">2. Propósito del Tratamiento</h3>
                <p>Utilizamos su información exclusivamente para:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Proveer asistencia técnica y comercial automatizada.</li>
                  <li>Gestionar pedidos o solicitudes de servicio.</li>
                  <li>Enviar notificaciones transaccionales (confirmaciones, estados de cuenta).</li>
                  <li>Mejorar la experiencia del usuario mediante análisis anónimos de interacción.</li>
                </ul>

                <h3 className="text-xl font-bold text-slate-900 mt-8">3. Base Legal para el Procesamiento</h3>
                <p>
                  Procesamos sus datos basándonos en:
                  <br />- <strong>Consentimiento Explícito:</strong> Al enviarnos el primer mensaje ("Hola", "Start", etc.) a través de WhatsApp.
                  <br />- <strong>Ejecución de un Contrato:</strong> Cuando la interacción es necesaria para proveerle un servicio contratado.
                </p>

                <h3 className="text-xl font-bold text-slate-900 mt-8">4. Sus Derechos (ARCO)</h3>
                <p>Usted tiene derecho en cualquier momento a:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  {[
                    { title: "Acceso", desc: "Saber qué datos tenemos sobre usted." },
                    { title: "Rectificación", desc: "Corregir información inexacta." },
                    { title: "Cancelación", desc: "Solicitar la eliminación de sus datos." },
                    { title: "Oposición", desc: "Revocar su consentimiento para el uso de datos." }
                  ].map((d, i) => (
                    <div key={i} className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                      <h5 className="font-bold text-slate-900">{d.title}</h5>
                      <p className="text-xs">{d.desc}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm italic">
                  Para ejercer estos derechos, envíenos un correo a <strong>info@korion.do</strong> o escríbanos directamente por WhatsApp solicitando "Baja de datos".
                </p>

                <h3 className="text-xl font-bold text-slate-900 mt-8">5. Servicios de WhatsApp para otros negocios</h3>
                <p>
                  Korion Technology SRL también ofrece, a través de su plataforma Ámbar, servicios de mensajería por WhatsApp a otros negocios. En esos casos tratamos los datos de sus clientes (nombre, teléfono, mensajes y datos de citas) por cuenta del negocio y para prestarle el servicio, como confirmar, recordar, cambiar o cancelar citas.
                </p>

                <h3 id="data-deletion" className="text-xl font-bold text-slate-900 mt-8 scroll-mt-24">6. Eliminación de datos</h3>
                <p>
                  Para solicitar la eliminación de sus datos, escriba a <strong>info@korion.do</strong> con el asunto «Baja de datos» e indique su número de teléfono y el negocio con el que se comunicó. También puede pedirlo por WhatsApp. Podremos conservar los datos que la ley nos obligue a guardar.
                </p>
              </div>
            </section>

            <hr className="border-slate-200" />

            {/* Section: Terms and Conditions */}
            <section id="terms" className="scroll-mt-24">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center mr-4">
                  <Scale className="text-green-600 w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Términos de Uso del Servicio</h2>
              </div>

              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-6">
                <h3 className="text-xl font-bold text-slate-900">1. Aceptación de los Términos</h3>
                <p>
                  Al utilizar el bot de WhatsApp de Korion Technology, usted acepta cumplir con estos términos y con todas las leyes y regulaciones aplicables. Si no está de acuerdo con alguna parte, debe dejar de utilizar el servicio inmediatamente.
                </p>

                <h3 className="text-xl font-bold text-slate-900 mt-8">2. Uso Permitido</h3>
                <p>
                  El servicio está diseñado para consultas legítimas sobre nuestros productos y servicios. Queda estrictamente prohibido:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Enviar contenido ofensivo, ilegal o difamatorio.</li>
                  <li>Intentar realizar ataques de denegación de servicio (DoS) contra el bot.</li>
                  <li>Utilizar el servicio para actividades fraudulentas.</li>
                </ul>

                <h3 className="text-xl font-bold text-slate-900 mt-8">3. Limitación de Responsabilidad</h3>
                <p>
                  Aunque nos esforzamos por ofrecer información precisa en tiempo real, Korion Technology no garantiza que el servicio sea ininterrumpido o libre de errores debido a que depende de infraestructuras externas (Meta/WhatsApp y redes móviles).
                </p>

                <h3 className="text-xl font-bold text-slate-900 mt-8">4. Actualizaciones</h3>
                <p>
                  Podemos actualizar estos términos periódicamente para reflejar cambios en nuestras prácticas o requerimientos de Meta. Le recomendamos revisar esta página regularmente.
                </p>
              </div>
            </section>

            {/* Contact Footer */}
            <div className="bg-slate-900 rounded-3xl p-8 text-white mt-16 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-korion-600/20 blur-3xl -mr-10 -mt-10"></div>
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-4 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-3 text-korion-500" />
                  ¿Tiene alguna duda legal?
                </h4>
                <p className="text-slate-400 mb-6 text-sm">
                  Nuestro equipo de cumplimiento está disponible para resolver sus inquietudes sobre el manejo de datos.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="mailto:info@korion.do" className="px-6 py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-korion-500 hover:text-white transition-all text-center">
                    Contactar Soporte
                  </a>
                  <a href="tel:+18499195711" className="px-6 py-3 border border-slate-700 bg-slate-800 rounded-xl font-bold hover:bg-slate-700 transition-all text-center">
                    +1 (849) 919-5711
                  </a>
                </div>
              </div>
            </div>
            
            <p className="text-center text-slate-400 text-xs mt-8">
              Última actualización: 30 de Diciembre de 2026.
              <br />
              &copy; Korion Technology SRL. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndCondition;

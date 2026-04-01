import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import api from '../api/axios'; // Importamos la configuración de axios
import { useCart } from '../context/CartContext'; // Importamos el hook del carrito
import {
  ArrowRight, Code2, Video, Cpu, Key, PenTool,
  ServerCog, Target, Eye, Atom, Server, Bot,
  Wifi, Cloud, MapPin, MessageCircle, ExternalLink,
  ShoppingCart, ChevronsRight // <<-- ¡AÑADIDO ESTE ICONO!
} from 'lucide-react';

const Home = () => {
  const { addToCart } = useCart();

  // Estado para los productos destacados (Cargados desde la API)
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Efecto para cargar productos al montar el componente
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products');
        // Filtramos para no mostrar software y tomamos los primeros 4
        // Ajusta este filtro según tus categorías reales en la DB
        const filtered = data.filter(p => p.category !== 'software').slice(0, 4);
        setFeaturedProducts(filtered);
      } catch (error) {
        console.error("Error cargando productos destacados:", error);
        // En caso de error, podrías dejar el estado vacío o mostrar un mensaje
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  // Handle Form Submission Success Modal
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state?.submissionSuccess) {
      Swal.fire({
        title: '¡Gracias por su tiempo!',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/1484/1484608.png', // Checkmark or generic thank you icon
        imageWidth: 100,
        imageHeight: 100,
        html: `
                <h3 class="text-xl font-bold text-slate-700 mb-2">Formulario Recibido</h3>
                <p class="text-slate-600">Hemos guardado sus respuestas correctamente.</p>
                <div class="mt-4 bg-blue-50 p-4 rounded-lg text-sm text-blue-800">
                    <p><strong>¿Tiene alguna duda?</strong></p>
                    <p>Por favor, contacte al agente que le está asistiendo.</p>
                </div>
            `,
        confirmButtonText: 'Entendido',
        confirmButtonColor: '#0f172a', // korion-900
        padding: '2em',
        customClass: {
          popup: 'rounded-2xl shadow-xl'
        }
      }).then(() => {
        // Clear state so modal doesn't show again on refresh (replace history)
        navigate('/', { replace: true, state: {} });
      });
    }
  }, [location, navigate]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fade-in">

      {/* === HERO SECTION === */}
      <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-korion-900">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')" }}>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-korion-900 via-korion-900/90 to-korion-900"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-korion-600/20 border border-korion-500/30 text-blue-200 text-sm font-semibold tracking-wide mb-6 animate-fade-in-up">
            RNC 133434377 · SANTO DOMINGO ESTE
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight animate-fade-in-up">
            Innovación que <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-korion-500 to-sky-300">conecta tu mundo</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-300 animate-fade-in-up">
            Transformamos la manera en que empresas e individuos operan mediante soluciones tecnológicas inteligentes, escalables y personalizadas.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up">
            <button onClick={() => scrollToSection('services')}
              className="px-8 py-3.5 border border-transparent text-base font-bold rounded-lg text-korion-900 bg-white hover:bg-gray-100 transition-all shadow-lg">
              Ver Servicios
            </button>
            <Link to="/catalog"
              className="px-8 py-3.5 border border-slate-600 text-base font-bold rounded-lg text-white hover:bg-korion-800 transition-all flex items-center justify-center">
              Ir al Catálogo
            </Link>
          </div>
        </div>
      </div>

      {/* === STATS BAR === */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-korion-600 relative z-20 -mt-10 shadow-xl rounded-xl hidden md:block">
          <div className="grid grid-cols-3 divide-x divide-white/20">
            <div className="p-6 text-center">
              <p className="text-3xl font-bold text-white">Integral</p>
              <p className="text-blue-100 text-sm font-medium mt-1">Software + Hardware</p>
            </div>
            <div className="p-6 text-center">
              <p className="text-3xl font-bold text-white">24/7</p>
              <p className="text-blue-100 text-sm font-medium mt-1">Soporte Técnico</p>
            </div>
            <div className="p-6 text-center">
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="text-blue-100 text-sm font-medium mt-1">Personalizado</p>
            </div>
          </div>
        </div>
      </div>

      {/* === ABOUT SECTION === */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-korion-900 sm:text-4xl mb-6">Más que tecnología,<br />creamos futuro.</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Korion Technology SRL nace con la visión de responder a la creciente demanda de soluciones tecnológicas integrales. No solo vendemos productos; acompañamos a nuestros clientes en su transformación digital.
              </p>
              <Link to="/about" className="text-korion-600 font-semibold hover:text-korion-800 flex items-center">
                Leer resumen ejecutivo <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <div className="grid gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="font-bold text-korion-600 mb-2 flex items-center"><Target className="w-4 h-4 mr-2" /> Nuestra Misión</h3>
                  <p className="text-sm text-slate-600">Transformar la manera en que empresas e individuos operan mediante soluciones tecnológicas inteligentes.</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="font-bold text-korion-600 mb-2 flex items-center"><Eye className="w-4 h-4 mr-2" /> Nuestra Visión</h3>
                  <p className="text-sm text-slate-600">Ser la empresa referente en el Caribe, reconocida por empoderar negocios con automatización e IA.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === 4. TECH STACK SCROLL === */}
      <section className="py-12 bg-korion-900 border-y border-slate-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center mb-10 relative z-10">
          <p className="text-slate-400 text-sm font-semibold tracking-wider uppercase">Tecnologías Líderes y Partners Certificados</p>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="flex w-max animate-scroll hover:pause">
            {/* GRUPO 1 */}
            <div className="flex items-center gap-16 px-8">
              <div className="flex items-center space-x-2 text-white/80"><Atom className="w-8 h-8 text-blue-400" /><span className="font-bold text-xl">React</span></div>
              <div className="flex items-center space-x-2 text-white/80"><Server className="w-8 h-8 text-green-400" /><span className="font-bold text-xl">Node.js</span></div>
              <div className="flex items-center space-x-2 text-white/80"><Bot className="w-8 h-8 text-yellow-400" /><span className="font-bold text-xl">OpenAI</span></div>
              <div className="flex items-center space-x-2 text-white/80"><Wifi className="w-8 h-8 text-cyan-400" /><span className="font-bold text-xl">IoT</span></div>
              <div className="flex items-center space-x-2 text-white/80"><Cloud className="w-8 h-8 text-orange-400" /><span className="font-bold text-xl">AWS</span></div>
              <img src="https://placehold.co/120x40/272D2D/FFFFFF/svg?text=Dahua" alt="Dahua" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="https://placehold.co/120x40/272D2D/FFFFFF/svg?text=Hikvision" alt="Hikvision" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="https://placehold.co/120x40/272D2D/FFFFFF/svg?text=Nice" alt="Nice" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
            </div>
            {/* GRUPO 2 (Duplicado) */}
            <div className="flex items-center gap-16 px-8">
              <div className="flex items-center space-x-2 text-white/80"><Atom className="w-8 h-8 text-blue-400" /><span className="font-bold text-xl">React</span></div>
              <div className="flex items-center space-x-2 text-white/80"><Server className="w-8 h-8 text-green-400" /><span className="font-bold text-xl">Node.js</span></div>
              <div className="flex items-center space-x-2 text-white/80"><Bot className="w-8 h-8 text-yellow-400" /><span className="font-bold text-xl">OpenAI</span></div>
              <div className="flex items-center space-x-2 text-white/80"><Wifi className="w-8 h-8 text-cyan-400" /><span className="font-bold text-xl">IoT</span></div>
              <div className="flex items-center space-x-2 text-white/80"><Cloud className="w-8 h-8 text-orange-400" /><span className="font-bold text-xl">AWS</span></div>
              <img src="https://placehold.co/120x40/272D2D/FFFFFF/svg?text=Dahua" alt="Dahua" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="https://placehold.co/120x40/272D2D/FFFFFF/svg?text=Hikvision" alt="Hikvision" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
              <img src="https://placehold.co/120x40/272D2D/FFFFFF/svg?text=Nice" alt="Nice" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </section>

      {/* === SERVICES GRID === */}
      <div id="services" className="py-24 bg-slate-50 bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-korion-600 font-bold uppercase tracking-wider text-sm">Nuestros Servicios</span>
            <h2 className="text-3xl font-bold text-korion-900 sm:text-4xl mt-2">Soluciones Integrales</h2>
            <p className="mt-4 text-lg text-slate-600">Desde el desarrollo de código hasta la instalación física.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Code2 />, title: "Desarrollo de Software", desc: "Sistemas SaaS, Apps Web y Móviles, Integración de IA." },
              { icon: <Video />, title: "Seguridad Electrónica", desc: "CCTV, Alarmas y Vigilancia Computarizada." },
              { icon: <Cpu />, title: "IoT & Domótica", desc: "Automatización industrial y Smart Home." },
              { icon: <Key />, title: "Control de Acceso", desc: "Motores, Barreras y Biométricos." },
              { icon: <PenTool />, title: "Branding & Diseño", desc: "Identidad corporativa y diseño UI/UX." },
              { icon: <ServerCog />, title: "Infraestructura TI", desc: "Redes, Cableado Estructurado y Auditoría." }
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border-t-4 border-korion-600 group">
                <div className="w-12 h-12 bg-korion-100 rounded-lg flex items-center justify-center mb-6 text-korion-600 group-hover:bg-korion-600 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-korion-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
          {/* BOTÓN "VER MÁS SOLUCIONES POR SECTOR" */}
          <div className="text-center mt-12">
            <Link to="/sectors" className="inline-flex items-center font-semibold text-white bg-korion-900 px-6 py-3 rounded-lg hover:bg-korion-800 transition-colors shadow-lg active:scale-95">
              Ver Más Soluciones por Sector <ChevronsRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* === 6. TESTIMONIOS (INSERTADO AQUÍ COMO PEDISTE) === */}
      <div id="home-testimonials" className="py-24 bg-white text-slate-800 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-korion-600 font-bold uppercase tracking-wider text-sm">Lo que dicen de Nosotros</span>
            <h2 className="text-3xl font-bold text-korion-900 sm:text-4xl mt-2">La Confianza de Nuestros Clientes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition-all">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full border-2 border-korion-600 flex items-center justify-center text-korion-600 font-bold bg-korion-50 mr-4 flex-shrink-0">D.L.</div>
                <div>
                  <p className="font-bold text-korion-900">David León</p>
                  <p className="text-xs text-slate-500">Gerente de Logística, Flete Xpress</p>
                </div>
              </div>
              <p className="italic text-slate-600 text-sm leading-relaxed">
                "El software a medida que desarrollaron para la gestión de inventario fue un cambio total. Es escalable, rápido y se ajustó perfectamente a nuestros procesos."
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition-all">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full border-2 border-korion-600 flex items-center justify-center text-korion-900 font-bold bg-korion-50 mr-4 flex-shrink-0">R.G.</div>
                <div>
                  <p className="font-bold text-korion-900">Ricardo García</p>
                  <p className="text-xs text-slate-500">Dealer Automotriz, AutoRD</p>
                </div>
              </div>
              <p className="italic text-slate-600 text-sm leading-relaxed">
                "Korion Tracker nos dio el control total de nuestra flota. La función de apagado remoto es invaluable para la seguridad. ¡Excelente servicio!"
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:shadow-lg transition-all">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full border-2 border-korion-600 flex items-center justify-center text-korion-600 font-bold bg-korion-50 mr-4 flex-shrink-0">M.C.</div>
                <div>
                  <p className="font-bold text-korion-900">Mariana Cedeño</p>
                  <p className="text-xs text-slate-500">Propietaria de Residencia</p>
                </div>
              </div>
              <p className="italic text-slate-600 text-sm leading-relaxed">
                "La instalación de la cerca eléctrica y el motor para el portón fue rápida y profesional. Ahora sentimos mucha más seguridad en casa."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* === FEATURED PRODUCTS (DINÁMICO) === */}
      <div id="products" className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-korion-600 font-bold uppercase tracking-wider text-sm">Hardware Destacado</span>
              <h2 className="text-3xl font-bold text-korion-900 mt-2">Equipos de Alta Gama</h2>
            </div>
            <div className="mt-6 md:mt-0">
              <Link to="/catalog" className="inline-flex items-center font-semibold text-white bg-korion-600 px-6 py-3 rounded-lg hover:bg-korion-700 transition-colors shadow-lg">
                Ver Todo el Catálogo <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Grid Dinámico de Productos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Estado de carga */}
            {loading ? (
              <div className="col-span-4 text-center py-10 text-slate-500">
                Cargando productos destacados...
              </div>
            ) : featuredProducts.length > 0 ? (
              // Mapeo de productos REALES desde la API
              featuredProducts.map((product) => (
                <div key={product._id || product.id} className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    <img
                      src={product.image || 'https://placehold.co/400?text=Producto'}
                      alt={product.name}
                      className="w-full h-full object-cover img-zoom"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-slate-500 font-medium mb-1 uppercase">{product.category}</p>
                    <h3 className="text-lg font-bold text-korion-900 mb-2 line-clamp-1">{product.name}</h3>
                    <div className="flex justify-between items-center mt-4">
                      <span className="font-bold text-korion-600">US ${product.price}</span>
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-korion-900 text-white p-2 rounded-full hover:bg-korion-700 transition-colors shadow-md active:scale-95"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              // Estado vacío si no hay productos en DB
              <div className="col-span-4 text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-500">No hay productos destacados aún.</p>
                <Link to="/admin" className="text-korion-600 text-sm font-bold hover:underline mt-2 inline-block">
                  Ir al Admin para crear productos
                </Link>
              </div>
            )}

            {/* Tarjeta de "Ver Más" (Solo visible si hay productos) */}
            {featuredProducts.length > 0 && (
              <Link to="/catalog" className="group bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 overflow-hidden hover:border-korion-500 transition-all duration-300 flex flex-col items-center justify-center p-8 cursor-pointer">
                <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <ArrowRight className="w-6 h-6 text-korion-600" />
                </div>
                <h3 className="font-bold text-korion-900">Ver Catálogo Completo</h3>
                <p className="text-xs text-slate-500 mt-1">Explorar más opciones</p>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* === TRACKER TEASER (CORREGIDO) === */}
      <div className="py-24 bg-korion-900 text-white relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-korion-600/20 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Grid de 2 columnas */}
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">

            {/* --- COLUMNA IZQUIERDA: TEXTO --- */}
            <div className="mb-10 lg:mb-0">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-bold tracking-wide uppercase mb-4">
                <span className="w-2 h-2 rounded-full bg-red-500 mr-2 animate-pulse"></span> Producto Destacado
              </div>
              <h2 className="text-4xl font-extrabold tracking-tight mb-6">Korion Tracker <span className="text-korion-500">GPS</span></h2>
              <p className="text-lg text-slate-300 mb-6">
                Administración profesional de flotas y vehículos personales. Rastreo en tiempo real 24/7, apagado remoto y reportes detallados.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/tracker" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-korion-600 hover:bg-korion-700 transition-colors shadow-lg">
                  Ver Planes <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
                <a href="https://tracker.korion.do" target="_blank" className="inline-flex items-center justify-center px-6 py-3 border border-slate-500 text-base font-medium rounded-md text-white hover:bg-slate-800 transition-colors">
                  Ir a Plataforma <ExternalLink className="ml-2 w-4 h-4" />
                </a>
              </div>
            </div>

            {/* --- COLUMNA DERECHA: MAPA ANIMADO --- */}
            <div>
              {/* Tarjeta del Mapa */}
              <div className="relative bg-slate-900 rounded-2xl p-1 shadow-2xl border border-slate-700 transform rotate-1 hover:rotate-0 transition-all duration-500 overflow-hidden group">
                {/* Contenedor Interno del Mapa */}
                <div className="bg-slate-800 rounded-xl overflow-hidden h-72 relative w-full">
                  {/* Fondo Grid */}
                  <div className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: 'linear-gradient(#475569 1px, transparent 1px), linear-gradient(90deg, #475569 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
                  </div>

                  {/* Mapa SVG Animado */}
                  <svg className="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
                    <path d="M0 50 H400 M0 150 H400 M0 250 H400 M100 0 V300 M300 0 V300" stroke="#334155" strokeWidth="2" fill="none" />
                    <path id="gps-route" d="M -20 150 L 100 150 L 150 100 L 250 100 L 300 200 L 420 200"
                      stroke="#2F74B4" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="10 5" className="opacity-60" />
                    <g>
                      <circle r="10" fill="rgba(239, 68, 68, 0.3)">
                        <animate attributeName="r" from="5" to="15" dur="1.5s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="0.8" to="0" dur="1.5s" repeatCount="indefinite" />
                        <animateMotion dur="12s" repeatCount="indefinite" rotate="auto">
                          <mpath href="#gps-route" />
                        </animateMotion>
                      </circle>
                      <circle r="5" fill="#ef4444" stroke="white" strokeWidth="2">
                        <animateMotion dur="12s" repeatCount="indefinite" rotate="auto">
                          <mpath href="#gps-route" />
                        </animateMotion>
                      </circle>
                    </g>
                  </svg>

                  {/* HUD Elements */}
                  <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur border border-slate-600 rounded px-3 py-1">
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider">ID: KOR-8821</p>
                    <p className="text-xs font-bold text-white flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> EN LÍNEA
                    </p>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur p-3 rounded-lg border border-slate-600 flex justify-between items-center shadow-lg">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase">Ubicación Actual</p>
                      <p className="text-sm font-bold text-white truncate">Av. 27 de Febrero, SD</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 uppercase">Velocidad</p>
                      <p className="text-sm font-mono font-bold text-korion-400">65 km/h</p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center hover:bg-korion-600 transition-colors cursor-pointer text-white">+</div>
                    <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center hover:bg-korion-600 transition-colors cursor-pointer text-white">-</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* === CTA FINAL === */}
      {/* === 9. CTA FINAL === */}
      <section className="py-20 bg-korion-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl font-bold text-white mb-6">¿Listo para modernizar tu entorno?</h2>
          <p className="text-blue-100 text-lg mb-8">Ya sea que necesites automatizar tu hogar, asegurar tu negocio o desarrollar software a medida, tenemos la solución.</p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="https://wa.me/18499195711" target="_blank" className="bg-white text-korion-600 px-8 py-3.5 rounded-lg font-bold hover:bg-slate-100 transition-colors shadow-lg flex items-center justify-center">
              <MessageCircle className="w-5 h-5 mr-2" /> Chatear por WhatsApp
            </a>

            <a href="mailto:info@korion.do" className="bg-slate-800 text-white border border-slate-600 px-8 py-3.5 rounded-lg font-bold hover:bg-slate-900 transition-colors flex items-center justify-center shadow-lg">
              Enviar Correo
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
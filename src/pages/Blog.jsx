import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, ArrowRight, ChevronsRight } from 'lucide-react';
// Nota: Aquí se usaría el import de api si la ruta /articles existiera: import api from '../api/axios';

const Blog = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    // Mock Data (Simula la carga desde la base de datos)
    const MOCK_ARTICLES = [
        { id: 1, title: 'El Impacto de la IA en la Seguridad Domótica: Un futuro conectado', category: 'Tecnología', date: '15 de Nov', desc: 'Descubre cómo la Inteligencia Artificial está transformando los sistemas de seguridad en el hogar, permitiendo detección predictiva y respuestas automatizadas. Esta es la noticia más relevante del mes.', image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9d13?auto=format&fit=crop&w=800&q=80' },
        { id: 2, title: 'Automatización Total en Logística "El Faro"', category: 'Caso de Éxito', date: '8 de Nov', desc: 'Detalles de nuestro último proyecto: integración de IoT y sistemas de barreras vehiculares para optimizar el flujo de camiones en un centro de distribución mayor.', image: 'https://images.unsplash.com/photo-1582213600645-31a89c93246f?auto=format&fit=crop&w=800&q=80' },
        { id: 3, title: 'Guía Rápida: Configuración de Korion Tracker en 5 pasos', category: 'Tutorial', date: '1 de Nov', desc: 'Te mostramos paso a paso cómo activar y configurar tu nuevo dispositivo GPS y empezar a monitorear tu vehículo desde la aplicación móvil.', image: 'https://images.unsplash.com/photo-1544717297-fa95b8ee9488?auto=format&fit=crop&w=800&q=80' },
        { id: 4, title: 'Tendencias en Cámaras CCTV: 8K y más', category: 'Tecnología', date: '25 de Oct', desc: 'Análisis de los nuevos estándares en videovigilancia de ultra alta definición y sus requisitos de ancho de banda.', image: 'https://images.unsplash.com/photo-1533758225547-495c02111516?auto=format&fit=crop&w=800&q=80' },
    ];

    useEffect(() => {
        // En un entorno MERN real, aquí usarías api.get('/articles')
        setTimeout(() => {
            setArticles(MOCK_ARTICLES);
            setLoading(false);
        }, 500);
    }, []);
    
    // Lógica para asignar colores según la categoría
    const getCategoryStyles = (category) => {
        switch (category) {
            case 'Tecnología': return { tag: 'text-korion-600 bg-korion-100', text: 'text-korion-700' };
            case 'Caso de Éxito': return { tag: 'text-red-600 bg-red-100', text: 'text-red-700' };
            case 'Tutorial': return { tag: 'text-green-600 bg-green-100', text: 'text-green-700' };
            default: return { tag: 'text-slate-600 bg-slate-100', text: 'text-slate-700' };
        }
    };

    // Función para renderizar la tarjeta GRANDE (Featured)
    const renderFeaturedCard = (article) => {
        const styles = getCategoryStyles(article.category);
        
        return (
            <div className="md:col-span-3 bg-white rounded-2xl shadow-2xl overflow-hidden border border-korion-600/30 group transition-all duration-300 mb-12">
                <div className="flex flex-col md:flex-row">
                    {/* Imagen */}
                    <div className="relative md:w-1/2 h-64 md:h-96 overflow-hidden bg-slate-100 flex-shrink-0">
                        <img 
                            src={article.image || 'https://placehold.co/800x400?text=Articulo'} 
                            alt={article.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                    
                    {/* Contenido */}
                    <div className="md:w-1/2 p-8 flex flex-col justify-center">
                        <span className={`text-sm font-semibold ${styles.tag} px-3 py-1 rounded uppercase tracking-wider`}>
                            {article.category} - DESTACADO
                        </span>
                        <h4 className="text-3xl font-extrabold text-korion-900 mt-3 mb-4 leading-tight line-clamp-3">{article.title}</h4>
                        <p className="text-lg text-slate-600 mb-6 line-clamp-4">{article.desc}</p>
                        
                        <div className="flex justify-between items-center border-t border-slate-100 pt-4">
                            <span className="text-sm text-slate-400">Publicado: {article.date}</span>
                            <Link to={`/blog/${article.id}`} className={`font-bold text-base flex items-center ${styles.text} hover:underline`}>
                                Leer artículo completo <ArrowRight className="w-5 h-5 ml-2" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    // Función para renderizar las tarjetas PEQUEÑAS
    const renderArticleCard = (article) => {
        const styles = getCategoryStyles(article.category);

        return (
            <div key={article.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200 group transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5">
                
                <div className="h-48 overflow-hidden bg-slate-100">
                    <img 
                        src={article.image || 'https://placehold.co/800x400/CCCCCC/333333?text=Articulo'} 
                        alt={article.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </div>
                
                <div className="p-6">
                    <span className={`text-xs font-semibold ${styles.tag} px-2 py-0.5 rounded uppercase tracking-wider`}>
                        {article.category}
                    </span>
                    
                    <h4 className="text-xl font-bold text-korion-900 mt-3 mb-3 line-clamp-2">{article.title}</h4>
                    <p className="text-slate-600 text-sm mb-4 line-clamp-3">{article.desc}</p>
                    
                    <div className="flex justify-between items-center border-t border-slate-100 pt-3 mt-auto">
                        <span className="text-xs text-slate-400">Publicado: {article.date}</span>
                        <Link to={`/blog/${article.id}`} className={`font-semibold text-sm flex items-center ${styles.text} hover:underline`}>
                            Leer más <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                    </div>
                </div>
            </div>
        );
    };


    const featuredArticle = articles[0];
    const remainingArticles = articles.slice(1);

    return (
        <section id="blog" className="fade-in bg-slate-50 min-h-screen">
            
            {/* --- Header de la página --- */}
            <div className="bg-korion-900 text-white py-16 pt-32">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-4">Blog y Novedades</h2>
                    <p className="text-xl text-slate-300">Noticias de tecnología, trabajos realizados y tutoriales.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h3 className="text-2xl font-bold text-korion-900 mb-8">Últimas Publicaciones</h3>
                
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <Loader2 className="w-10 h-10 text-korion-600 animate-spin" />
                        <span className="ml-3 text-slate-500">Cargando artículos...</span>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            
                            {/* RENDERIZADO DEL ARTÍCULO DESTACADO (1) */}
                            {featuredArticle && renderFeaturedCard(featuredArticle)}
                            
                            {/* RENDERIZADO DE LOS ARTÍCULOS SECUNDARIOS (2, 3, 4, etc.) */}
                            {remainingArticles.map(renderArticleCard)}

                        </div>

                        <div className="text-center mt-12">
                            <button className="inline-flex items-center font-semibold text-korion-900 border border-korion-900 px-6 py-3 rounded-lg hover:bg-korion-900 hover:text-white transition-colors shadow-md active:scale-95">
                                Cargar Más Noticias <ChevronsRight className="ml-2 w-4 h-4" />
                            </button>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

export default Blog;
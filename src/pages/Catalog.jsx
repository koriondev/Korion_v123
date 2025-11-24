import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { Search, Filter, ShoppingCart, Plus, Loader2 } from 'lucide-react';

const Catalog = () => {
  const { addToCart } = useCart();
  
  // Estado para productos reales cargados desde la API
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filtros
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  // 1. Cargar productos desde el Backend al iniciar
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Petición a tu API (Express)
        const { data } = await api.get('/products');
        setProducts(data);
      } catch (error) {
        console.error("Error conectando al backend:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 2. Filtrado en el frontend basado en el estado
  const filteredProducts = products.filter(p => {
    const matchesCategory = filter === 'all' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Lista de categorías para los botones
  const categories = ['seguridad', 'automatizacion', 'software', 'acceso'];

  return (
    <div className="fade-in bg-slate-50 min-h-screen pb-20">
      
      {/* Header Catálogo y Buscador */}
      <div className="bg-white shadow-sm pt-24 pb-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-korion-900">Catálogo Completo</h2>
          <p className="text-slate-500 mt-2">Explora todos nuestros productos y soluciones.</p>
          
          {/* Buscador */}
          <div className="mt-6 max-w-md mx-auto relative">
            <input 
              type="text" 
              placeholder="Buscar producto..." 
              className="w-full pl-10 pr-4 py-3 rounded-full border border-slate-300 focus:outline-none focus:border-korion-500 focus:ring-2 focus:ring-korion-200 transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Filtros Categoría (Tabs) */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button 
              onClick={() => setFilter('all')}
              className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                filter === 'all' 
                  ? 'bg-korion-900 text-white shadow-md' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              Todos
          </button>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                filter === cat 
                  ? 'bg-korion-900 text-white shadow-md' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* --- GRID DE PRODUCTOS --- */}
        {loading ? (
          // Estado de Carga
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-10 h-10 text-korion-600 animate-spin" />
            <span className="ml-3 text-slate-500">Cargando catálogo...</span>
          </div>
        ) : filteredProducts.length > 0 ? (
          // Grid de Productos
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <div key={product._id || product.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
                
                {/* Imagen y Categoría */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img 
                    src={product.image || 'https://placehold.co/400?text=Sin+Imagen'} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold uppercase tracking-wider text-korion-700">
                    {product.category}
                  </div>
                </div>
                
                {/* Detalles y Botón */}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="font-bold text-korion-900 mb-1 text-lg line-clamp-1">{product.name}</h3>
                  <p className="text-sm text-slate-500 mb-4 flex-grow line-clamp-2">{product.desc}</p>
                  
                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-100">
                    <span className="font-bold text-korion-600 text-xl">
                      {product.price > 0 ? `US $${product.price}` : 'Cotizar'}
                    </span>
                    <button 
                      onClick={() => addToCart(product)} 
                      className="bg-korion-900 text-white p-2 rounded-lg hover:bg-korion-700 transition-colors active:scale-95 flex items-center gap-2 pr-3"
                    >
                      <Plus className="w-5 h-5" /> <span className="text-xs font-bold">Agregar</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Estado Vacío (Si la API devuelve 0 o los filtros no encuentran nada)
          <div className="text-center py-20 bg-white rounded-xl shadow-md border border-slate-200 text-slate-400">
            <Filter className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p className="text-lg">No se encontraron productos para esta categoría.</p>
            {/* Si el catálogo está vacío, pide al usuario que vaya al admin (si está autenticado) */}
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;
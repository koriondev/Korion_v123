import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingCart, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext'; // Import useAuth

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const { openCart, cartCount } = useCart();
  const { user, logout } = useAuth(); // Get user and logout

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsSolutionsOpen(false);
  };

  return (
    <header className="fixed w-full top-0 z-50 glass-effect border-b border-slate-200 shadow-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* =======================================
              1. ZONA IZQUIERDA (LOGO DE IMAGEN) 
          ======================================= */}
          <div className="flex-1 flex justify-start">
            <Link to="/" className="flex items-center group" onClick={closeMobileMenu}>

              {/* === LOGO DE IMAGEN (PUBLIC FOLDER) === */}
              <img
                src="/korion-logo.png"
                alt="Korion Technology Logo"
                className="h-10 w-auto mr-2"
              />
              {/* ====================================== */}

            </Link>
          </div>

          {/* === 2. CENTRO: MENÚ DE NAVEGACIÓN === */}
          <nav className="hidden lg:flex items-center justify-center space-x-8">
            <Link to="/" className="text-sm font-medium text-korion-900 hover:text-korion-600 transition-colors">Inicio</Link>
            <Link to="/about" className="text-sm font-medium text-korion-900 hover:text-korion-600 transition-colors">Nosotros</Link>
            <Link to="/tracker" className="text-sm font-medium text-korion-900 hover:text-korion-600 transition-colors">Tracker GPS</Link>



            <Link to="/catalog" className="text-sm font-medium text-korion-900 hover:text-korion-600 transition-colors">Catálogo</Link>
            <Link to="/blog" className="text-sm font-medium text-korion-900 hover:text-korion-600 transition-colors">Noticias</Link>

            {/* Dropdown Soluciones */}
            <div className="relative group">
              <button className="flex items-center text-sm font-medium text-korion-900 hover:text-korion-600 transition-colors focus:outline-none h-16">
                Soluciones <ChevronDown size={16} className="ml-1 group-hover:rotate-180 transition-transform duration-200" />
              </button>

              {/* Menú Flotante */}
              <div className="absolute left-1/2 transform -translate-x-1/2 mt-0 w-56 rounded-xl shadow-xl bg-white border border-slate-100 ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 top-full">
                <div className="py-1">
                  <Link to="/sectors" className="block px-4 py-3 text-sm text-slate-700 hover:bg-korion-50 hover:text-korion-700">Sectores</Link>
                  <Link to="/configurator" className="block px-4 py-3 text-sm text-slate-700 hover:bg-korion-50 hover:text-korion-700">Configurador Cámaras</Link>
                  <Link to="/comparison" className="block px-4 py-3 text-sm text-slate-700 hover:bg-korion-50 hover:text-korion-700">Comparador Productos</Link>
                </div>
              </div>
            </div>

          </nav>

          {/* === 3. DERECHA: ACCIONES (CARRITO Y LOGIN) === */}
          <div className="flex-1 flex justify-end items-center gap-4">

            {/* Botón Carrito */}
            <button
              onClick={openCart}
              className="relative p-2 text-korion-900 hover:text-korion-600 transition-colors hover:bg-slate-100 rounded-full"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="cart-badge animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Botones Auth (Desktop) */}
            <div className="hidden lg:flex items-center gap-3 pl-2 border-l border-slate-300">
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-slate-700">Hola, {user.name.split(' ')[0]}</span>
                  <button onClick={logout} className="text-sm font-bold text-red-500 hover:text-red-700 transition-colors">
                    Salir
                  </button>
                  {user.role === 'admin' ? (
                    <Link to="/admin" className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
                      Admin
                    </Link>
                  ) : (
                    <Link to="/client-dashboard" className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
                      Mis Formularios
                    </Link>
                  )}

                </div>
              ) : (
                <>
                  <Link to="/login" className="text-sm font-bold text-korion-600 hover:text-korion-800 transition-colors">
                    Ingresar
                  </Link>
                  <Link to="/register" className="bg-korion-900 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-korion-800 shadow-md transition-all hover:-translate-y-0.5">
                    Registro
                  </Link>
                </>
              )}
            </div>

            {/* Botón Menú Móvil */}
            <div className="lg:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-korion-900 p-1">
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* === MENÚ MÓVIL === */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl h-[calc(100vh-64px)] overflow-y-auto animate-fade-in-up">
          <div className="p-4 space-y-2">
            <Link to="/" className="block px-4 py-3 rounded-lg hover:bg-slate-50 font-medium text-korion-900" onClick={closeMobileMenu}>Inicio</Link>
            <Link to="/about" className="block px-4 py-3 rounded-lg hover:bg-slate-50 font-medium text-korion-900" onClick={closeMobileMenu}>Nosotros</Link>
            <Link to="/tracker" className="block px-4 py-3 rounded-lg hover:bg-slate-50 font-medium text-korion-900" onClick={closeMobileMenu}>Tracker GPS</Link>

            {/* Dropdown Móvil */}
            <div>
              <button
                onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
                className="flex items-center justify-between w-full px-4 py-3 rounded-lg hover:bg-slate-50 font-medium text-korion-900"
              >
                Soluciones <ChevronDown size={16} className={`transition-transform ${isSolutionsOpen ? 'rotate-180' : ''}`} />
              </button>
              {isSolutionsOpen && (
                <div className="pl-8 space-y-1 bg-slate-50 py-2 rounded-lg mx-2">
                  <Link to="/sectors" className="block px-4 py-2 text-sm text-slate-600" onClick={closeMobileMenu}>Sectores</Link>
                  <Link to="/configurator" className="block px-4 py-2 text-sm text-slate-600" onClick={closeMobileMenu}>Configurador CCTV</Link>
                  <Link to="/comparison" className="block px-4 py-2 text-sm text-slate-600" onClick={closeMobileMenu}>Comparador</Link>
                </div>
              )}
            </div>

            <Link to="/catalog" className="block px-4 py-3 rounded-lg hover:bg-slate-50 font-medium text-korion-900" onClick={closeMobileMenu}>Catálogo</Link>
            <Link to="/blog" className="block px-4 py-3 rounded-lg hover:bg-slate-50 font-medium text-korion-900" onClick={closeMobileMenu}>Noticias</Link>

            <div className="border-t border-slate-100 my-4 pt-4 flex gap-4">
              {user ? (
                <>

                  {user.role === 'admin' ? (
                    <Link to="/admin" className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold shadow-lg text-center" onClick={closeMobileMenu}>Admin</Link>
                  ) : (
                    <Link to="/client-dashboard" className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold shadow-lg text-center" onClick={closeMobileMenu}>Mis Formularios</Link>
                  )}
                  <button onClick={() => { logout(); closeMobileMenu(); }} className="flex-1 text-red-500 font-bold py-3 rounded-lg border border-slate-200">Salir</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="flex-1 text-korion-600 font-bold py-3 rounded-lg border border-slate-200 text-center" onClick={closeMobileMenu}>Ingresar</Link>
                  <Link to="/register" className="flex-1 bg-korion-900 text-white py-3 rounded-lg font-bold shadow-lg text-center" onClick={closeMobileMenu}>Registro</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
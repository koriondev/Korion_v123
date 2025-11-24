import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Contexto
import { CartProvider } from './context/CartContext';

// Componentes Globales
import Header from './components/Header';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import ScrollToTop from './components/ScrollToTop'; // <-- Componente de Corrección

// Páginas (Asumiendo que has creado todos estos placeholders)
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import About from './pages/About';
import AdminPanel from './pages/AdminPanel';
import Tracker from './pages/Tracker';
import Blog from './pages/Blog';
import Sectors from './pages/Sectors';
import Configurator from './pages/Configurator';
import Comparison from './pages/Comparison';
import Legal from './pages/Legal';


function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop /> {/* <-- AQUÍ: Detecta el cambio de ruta y fuerza el scroll a (0, 0) */}
        
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
          
          {/* 1. NAVBAR FIJO ARRIBA */}
          <Header />
          
          {/* 2. SIDEBAR DEL CARRITO */}
          <CartSidebar />
          
          {/* 3. CONTENIDO PRINCIPAL (Ocupa el espacio restante) */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/about" element={<About />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/tracker" element={<Tracker />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/sectors" element={<Sectors />} /> 
              <Route path="/configurator" element={<Configurator />} />
              <Route path="/comparison" element={<Comparison />} />
              <Route path="/legal" element={<Legal />} />
              
            </Routes>
          </main>

          {/* 4. FOOTER FIJO ABAJO */}
          <Footer />
          
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
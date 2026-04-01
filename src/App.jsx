import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';

// Contexto
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext'; // Import AuthProvider

// Componentes Globales
import Header from './components/Header';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import ScrollToTop from './components/ScrollToTop';

// Páginas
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

// Auth Pages (New)
import Login from './pages/Login';
import Register from './pages/Register';
import ClientDashboard from './pages/ClientDashboard';
import TermsAndCondition from './pages/TermsAndCondition';

import FormRenderer from './pages/FormRenderer';
import FormEditor from './pages/FormEditor';

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div>Cargando...</div>;

  if (!user) {
    const isFormPath = location.pathname.includes('/fill/');
    const redirectPath = isFormPath ? '/register' : '/login';
    return <Navigate to={redirectPath} state={{ from: location }} replace />;
  }

  // Role based check
  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/client-dashboard" replace />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />

          <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">

            {/* 1. NAVBAR FIJO ARRIBA */}
            <Header />

            {/* 2. SIDEBAR DEL CARRITO */}
            <CartSidebar />

            {/* 3. CONTENIDO PRINCIPAL */}
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/about" element={<About />} />
                <Route path="/admin" element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminPanel />
                  </ProtectedRoute>
                } />
                <Route path="/tracker" element={<Tracker />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/sectors" element={<Sectors />} />
                <Route path="/configurator" element={<Configurator />} />
                <Route path="/comparison" element={<Comparison />} />
                <Route path="/legal" element={<Legal />} />
                <Route path="/terms-and-condition" element={<TermsAndCondition />} />

                {/* Nuevas Rutas de Auth */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/client-dashboard" element={
                  <ProtectedRoute>
                    <ClientDashboard />
                  </ProtectedRoute>
                } />

                <Route
                  path="/fill/:id"
                  element={
                    <ProtectedRoute>
                      <FormRenderer />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/admin/edit/:id"
                  element={
                    <ProtectedRoute adminOnly={true}>
                      <FormEditor />
                    </ProtectedRoute>
                  }
                />

              </Routes>
            </main>

            {/* 4. FOOTER FIJO ABAJO */}
            <Footer />

          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
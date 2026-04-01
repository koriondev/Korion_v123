import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Phone, Mail } from 'lucide-react';


const Footer = () => {
  return (
    <footer className="bg-korion-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid de 4 Columnas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Columna 1: Marca */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-korion-600 rounded flex items-center justify-center text-white mr-2">
                <Cpu size={20} />
              </div>
              <span className="text-lg font-bold tracking-tight">KORION</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Tecnología, Control y Futuro.
            </p>
            <Link to="/terms-and-condition" className="text-sm text-korion-500 hover:text-white font-medium transition-colors">
              Políticas y Condiciones
            </Link>
          </div>

          {/* Columna 2: Enlaces */}
          <div>
            <h4 className="font-bold mb-4 text-korion-500">Enlaces</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-white transition-colors">Inicio</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Nosotros</Link></li>
              <li><Link to="/catalog" className="hover:text-white transition-colors">Catálogo</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Noticias</Link></li>
            </ul>
          </div>

          {/* Columna 3: Soluciones */}
          <div>
            <h4 className="font-bold mb-4 text-korion-500">Soluciones</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link to="/sectors" className="hover:text-white transition-colors">Por Sector</Link></li>
              <li><Link to="/configurator" className="hover:text-white transition-colors">Configurador CCTV</Link></li>
              <li><Link to="/comparison" className="hover:text-white transition-colors">Comparador</Link></li>
              <li><Link to="/legal" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div>
            <h4 className="font-bold mb-4 text-korion-500">Contacto</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-center group">
                <Phone className="w-4 h-4 mr-3 text-korion-600 group-hover:text-white transition-colors" /> 
                <span>+1 (849) 919-5711</span>
              </li>
              <li className="flex items-center group">
                <Mail className="w-4 h-4 mr-3 text-korion-600 group-hover:text-white transition-colors" /> 
                <span>info@korion.do</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} Korion Technology SRL.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

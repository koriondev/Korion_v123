import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  // Obtenemos la ubicación actual (la URL)
  const { pathname } = useLocation();

  // Cuando el 'pathname' (la ruta) cambia, ejecutamos window.scrollTo(0, 0)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Este componente no renderiza nada visible, solo maneja el efecto lateral
  return null;
};

export default ScrollToTop;

import React, { createContext, useState, useContext, useEffect } from 'react';
import Swal from 'sweetalert2';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  // Cargar carrito guardado o empezar vacío
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('korion_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Guardar en localStorage cada vez que cambie el carrito
  useEffect(() => {
    localStorage.setItem('korion_cart', JSON.stringify(cart));
  }, [cart]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        // Si ya existe, aumentamos cantidad
        return prev.map(item => 
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      // Si es nuevo, lo agregamos con cantidad 1
      return [...prev, { ...product, qty: 1 }];
    });

    // Alerta bonita
    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true
    });
    Toast.fire({ icon: 'success', title: 'Agregado al carrito' });

    openCart(); // Abrir el carrito automáticamente al agregar
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  const checkoutWhatsApp = () => {
    if (cart.length === 0) return;
    let msg = "Hola Korion Technology, me gustaría cotizar el siguiente pedido:%0A%0A";
    cart.forEach(item => {
      msg += `▪️ ${item.qty}x ${item.name} - $${(item.price * item.qty).toLocaleString()}%0A`;
    });
    msg += `%0A*Total Estimado: US $${cartTotal.toLocaleString()}*`;
    window.open(`https://wa.me/18499195711?text=${msg}`, '_blank');
  };

  return (
    <CartContext.Provider value={{ 
      cart, isCartOpen, openCart, closeCart, addToCart, 
      removeFromCart, updateQuantity, clearCart, cartTotal, cartCount, checkoutWhatsApp 
    }}>
      {children}
    </CartContext.Provider>
  );
};
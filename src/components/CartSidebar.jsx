import React from 'react';
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartSidebar = () => {
  const { 
    cart, isCartOpen, closeCart, removeFromCart, 
    updateQuantity, cartTotal, checkoutWhatsApp 
  } = useCart();

  return (
    <>
      {/* Overlay oscuro */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={closeCart}
      />

      {/* Sidebar deslizante */}
      <div className={`fixed inset-y-0 right-0 w-full max-w-md bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>

        {/* Header del Carrito */}
        <div className="p-5 bg-korion-900 text-white flex justify-between items-center shadow-md">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" /> Tu Carrito
          </h2>
          <button onClick={closeCart} className="p-1 hover:bg-white/20 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Lista de Productos */}
        <div className="flex-grow overflow-y-auto p-5 space-y-4 bg-slate-50">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
              <ShoppingBag className="w-16 h-16 opacity-20" />
              <p className="text-lg font-medium">El carrito está vacío</p>
              <button onClick={closeCart} className="text-korion-600 font-bold hover:underline">
                Volver a la tienda
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex gap-4 animate-fade-in-up">
                <div className="w-20 h-20 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.image || 'https://placehold.co/100'} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-korion-900 line-clamp-1">{item.name}</h3>
                  <p className="text-korion-600 font-bold text-sm">US ${item.price}</p>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center bg-slate-100 rounded-lg">
                      <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-korion-600"><Minus className="w-4 h-4"/></button>
                      <span className="w-8 text-center text-sm font-bold">{item.qty}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-korion-600"><Plus className="w-4 h-4"/></button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 p-2">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-slate-200 shadow-lg">
            <div className="flex justify-between items-center mb-4 text-xl">
              <span className="text-slate-600 font-medium">Total Estimado:</span>
              <span className="font-extrabold text-korion-900">US ${cartTotal.toLocaleString()}</span>
            </div>
            <button 
              onClick={checkoutWhatsApp}
              className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95"
            >
              <MessageCircle className="w-6 h-6" /> Solicitar por WhatsApp
            </button>
            <p className="text-center text-xs text-slate-400 mt-3">
              * Los precios finales pueden variar según instalación e impuestos.
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import Swal from 'sweetalert2';
import { Trash2, Plus, LayoutDashboard, Package, LogOut } from 'lucide-react';

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', category: 'seguridad', image: '', desc: '' });

  // Cargar productos
  const fetchProducts = async () => {
    try {
      const { data } = await api.get('/products');
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  // Manejar formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Enviar ID numérico aleatorio temporal para mantener consistencia con tu modelo anterior
      // Lo ideal es dejar que Mongo genere el _id
      const payload = { ...form, id: Date.now() }; 
      await api.post('/products', payload);

      Swal.fire('Éxito', 'Producto creado correctamente', 'success');
      setForm({ name: '', price: '', category: 'seguridad', image: '', desc: '' });
      fetchProducts();
    } catch (error) {
      Swal.fire('Error', 'No se pudo crear el producto', 'error');
    }
  };

  // Eliminar producto
  const handleDelete = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      Swal.fire('Eliminado', 'Producto eliminado', 'success');
      fetchProducts();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100 pt-16">
      {/* Sidebar Simple */}
      <aside className="w-64 bg-korion-900 text-white hidden md:block p-6">
        <h2 className="text-2xl font-bold mb-8">Admin CMS</h2>
        <nav className="space-y-4">
          <button className="flex items-center gap-3 w-full p-3 bg-korion-800 rounded-lg"><Package size={20}/> Productos</button>
          <button onClick={() => window.location.href='/'} className="flex items-center gap-3 w-full p-3 hover:bg-korion-800 rounded-lg text-red-300"><LogOut size={20}/> Salir</button>
        </nav>
      </aside>

      {/* Contenido Principal */}
      <main className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-3xl font-bold text-korion-900 mb-8">Gestión de Catálogo</h1>

        {/* Formulario de Creación */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8 border border-slate-200">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Plus size={20}/> Agregar Producto</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required type="text" placeholder="Nombre del Producto" className="p-3 border rounded-lg" 
              value={form.name} onChange={e => setForm({...form, name: e.target.value})} />

            <input required type="number" placeholder="Precio (US$)" className="p-3 border rounded-lg" 
              value={form.price} onChange={e => setForm({...form, price: e.target.value})} />

            <select className="p-3 border rounded-lg" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
              <option value="seguridad">Seguridad</option>
              <option value="automatizacion">Automatización</option>
              <option value="software">Software</option>
              <option value="acceso">Control de Acceso</option>
            </select>

            <input type="text" placeholder="URL de Imagen" className="p-3 border rounded-lg" 
              value={form.image} onChange={e => setForm({...form, image: e.target.value})} />

            <textarea placeholder="Descripción corta" className="p-3 border rounded-lg col-span-1 md:col-span-2" 
              value={form.desc} onChange={e => setForm({...form, desc: e.target.value})} />

            <button type="submit" className="bg-green-600 text-white font-bold py-3 rounded-lg col-span-1 md:col-span-2 hover:bg-green-700">Guardar Producto</button>
          </form>
        </div>

        {/* Tabla de Productos */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 font-bold text-slate-600">Nombre</th>
                <th className="p-4 font-bold text-slate-600">Precio</th>
                <th className="p-4 font-bold text-slate-600">Categoría</th>
                <th className="p-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map(p => (
                <tr key={p._id || p.id} className="hover:bg-slate-50">
                  <td className="p-4">{p.name}</td>
                  <td className="p-4 font-bold text-korion-600">${p.price}</td>
                  <td className="p-4"><span className="bg-slate-100 px-2 py-1 rounded text-xs uppercase font-bold">{p.category}</span></td>
                  <td className="p-4 text-right">
                    <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-full">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && <p className="p-8 text-center text-slate-400">No hay productos registrados.</p>}
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import Swal from 'sweetalert2';
import { Trash2, Plus, LayoutDashboard, Package, LogOut, FileText, Share2, ClipboardList, Eye, Edit2, Users, FileCheck } from 'lucide-react';

import { useAuth } from '../context/AuthContext';

const AdminPanel = () => {
  const { logout } = useAuth();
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

  // === GESTIÓN DE FORMULARIOS ===
  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'forms'
  const [forms, setForms] = useState([]);
  const [newFormTitle, setNewFormTitle] = useState('');

  const fetchForms = async () => {
    try {
      const { data } = await api.get('/templates');
      setForms(data);
    } catch (error) {
      console.error(error);
    }
  };


  // === GESTIÓN DE RESULTADOS (SUBMISSIONS) ===
  const [submissions, setSubmissions] = useState([]);
  const fetchSubmissions = async () => {
    try {
      const { data } = await api.get('/submissions');
      setSubmissions(data);
    } catch (error) {
      console.error(error);
    }
  };

  // === GESTIÓN DE CLIENTES (USERS) ===
  const [users, setUsers] = useState([]);
  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (activeTab === 'forms') fetchForms();
    if (activeTab === 'submissions') fetchSubmissions();
    if (activeTab === 'users') fetchUsers();
  }, [activeTab]);

  const handleCreateForm = async () => {
    try {
      // Crea un formulario básico por defecto
      const payload = {
        title: newFormTitle || 'Nuevo Formulario',
        description: 'Formulario autogenerado',
        fields: [
          { label: 'Nombre Completo', type: 'text', required: true },
          { label: 'Email', type: 'text', required: true },
          { label: 'Comentarios', type: 'textarea', required: false }
        ]
      };
      await api.post('/templates', payload);
      Swal.fire('Creado', 'Formulario creado', 'success');
      setNewFormTitle('');
      fetchForms();
    } catch (error) {
      Swal.fire('Error', 'No se pudo crear el formulario', 'error');
    }
  };

  const copyLink = (id) => {
    const link = `${window.location.origin}/fill/${id}`;
    navigator.clipboard.writeText(link);
    Swal.fire('Copiado', 'Link copiado al portapapeles', 'success');
  };

  const handleDeleteForm = async (id) => {
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: "No podrás revertir esto.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/templates/${id}`);
        Swal.fire('Eliminado', 'Formulario eliminado', 'success');
        fetchForms();
      } catch (error) {
        Swal.fire('Error', 'No se pudo eliminar', 'error');
      }
    }
  };

  const handlePreview = (id) => {
    window.open(`/fill/${id}`, '_blank');
  };

  return (
    <div className="flex min-h-screen bg-slate-100 pt-16">
      {/* Sidebar Simple */}
      <aside className="w-64 bg-korion-900 text-white hidden md:block p-6 fixed h-full z-10">
        <h2 className="text-2xl font-bold mb-8">Admin CMS</h2>
        <nav className="space-y-4">
          <button onClick={() => setActiveTab('products')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors ${activeTab === 'products' ? 'bg-korion-800' : 'hover:bg-korion-800'}`}>
            <Package size={20} /> Productos
          </button>
          <button onClick={() => setActiveTab('forms')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors ${activeTab === 'forms' ? 'bg-korion-800' : 'hover:bg-korion-800'}`}>
            <FileText size={20} /> Formularios
          </button>
          <button onClick={() => setActiveTab('submissions')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors ${activeTab === 'submissions' ? 'bg-korion-800' : 'hover:bg-korion-800'}`}>
            <FileCheck size={20} /> Resultados
          </button>
          <button onClick={() => setActiveTab('users')} className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors ${activeTab === 'users' ? 'bg-korion-800' : 'hover:bg-korion-800'}`}>
            <Users size={20} /> Clientes
          </button>
          <button onClick={() => { logout(); }} className="flex items-center gap-3 w-full p-3 hover:bg-korion-800 rounded-lg text-red-300"><LogOut size={20} /> Salir</button>
        </nav>
      </aside>

      {/* Contenido Principal */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto w-full md:ml-64">

        {/* Mobile Tab Selector */}
        <div className="md:hidden flex space-x-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('products')}
            className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border transition-colors ${activeTab === 'products' ? 'bg-korion-900 text-white border-korion-900' : 'bg-white text-slate-600 border-slate-300'}`}
          >
            <Package size={16} /> Productos
          </button>
          <button
            onClick={() => setActiveTab('forms')}
            className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border transition-colors ${activeTab === 'forms' ? 'bg-korion-900 text-white border-korion-900' : 'bg-white text-slate-600 border-slate-300'}`}
          >
            <FileText size={16} /> Formularios
          </button>
        </div>

        {/* === VISTA PRODUCTOS === */}
        {activeTab === 'products' && (
          <>
            <h1 className="text-2xl md:text-3xl font-bold text-korion-900 mb-8">Gestión de Catálogo</h1>
            {/* Formulario de Creación */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8 border border-slate-200">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Plus size={20} /> Agregar Producto</h3>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input required type="text" placeholder="Nombre del Producto" className="p-3 border rounded-lg"
                  value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />

                <input required type="number" placeholder="Precio (US$)" className="p-3 border rounded-lg"
                  value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />

                <select className="p-3 border rounded-lg" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                  <option value="seguridad">Seguridad</option>
                  <option value="automatizacion">Automatización</option>
                  <option value="software">Software</option>
                  <option value="acceso">Control de Acceso</option>
                </select>

                <input type="text" placeholder="URL de Imagen" className="p-3 border rounded-lg"
                  value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />

                <textarea placeholder="Descripción corta" className="p-3 border rounded-lg col-span-1 md:col-span-2"
                  value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} />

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
          </>
        )}

        {/* === VISTA FORMULARIOS === */}
        {activeTab === 'forms' && (
          <>
            <h1 className="text-3xl font-bold text-korion-900 mb-8">Gestor de Formularios</h1>

            {/* Crear Formulario */}
            <div className="bg-white p-6 rounded-xl shadow-md mb-8 border border-slate-200 flex gap-4 items-end">
              <div className="flex-1">
                <label className="block text-sm font-bold text-slate-700 mb-2">Título del nuevo Formulario</label>
                <input
                  type="text"
                  value={newFormTitle}
                  onChange={(e) => setNewFormTitle(e.target.value)}
                  placeholder="Ej: Encuesta de Satisfacción"
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <button onClick={handleCreateForm} className="bg-korion-900 text-white font-bold py-3 px-6 rounded-lg hover:bg-korion-800 flex items-center gap-2">
                <Plus size={20} /> Crear
              </button>
            </div>

            {/* Lista de Formularios */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {forms.map(f => (
                <div key={f._id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-lg transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
                      <ClipboardList size={24} />
                    </div>
                    <span className="text-xs text-slate-400">{new Date(f.createdAt).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-lg font-bold text-korion-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-500 mb-6">{f.fields.length} campos configurados</p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => copyLink(f._id)}
                      className="flex-1 flex items-center justify-center gap-2 border border-korion-200 text-korion-700 font-bold py-2 rounded-lg hover:bg-korion-50 transition-colors text-sm"
                      title="Copiar Enlace"
                    >
                      <Share2 size={16} /> Copiar
                    </button>
                    <button
                      onClick={() => handlePreview(f._id)}
                      className="flex items-center justify-center gap-2 border border-blue-200 text-blue-600 font-bold py-2 px-3 rounded-lg hover:bg-blue-50 transition-colors"
                      title="Ver / Previsualizar"
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      onClick={() => window.location.href = `/admin/edit/${f._id}`}
                      className="flex items-center justify-center gap-2 border border-orange-200 text-orange-600 font-bold py-2 px-3 rounded-lg hover:bg-orange-50 transition-colors"
                      title="Editar"
                    >
                      <Edit2 size={18} />
                    </button>

                    <button
                      onClick={() => handleDeleteForm(f._id)}
                      className="flex items-center justify-center gap-2 border border-red-200 text-red-500 font-bold py-2 px-3 rounded-lg hover:bg-red-50 transition-colors"
                      title="Eliminar"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
              {forms.length === 0 && <p className="col-span-3 text-center text-slate-400 py-10">No has creado formularios aún.</p>}
            </div>
          </>

        )}

        {/* === VISTA RESULTADOS === */}
        {activeTab === 'submissions' && (
          <>
            <h1 className="text-3xl font-bold text-korion-900 mb-8">Resultados de Formularios</h1>
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="p-4 font-bold text-slate-600">Usuario</th>
                    <th className="p-4 font-bold text-slate-600">Formulario</th>
                    <th className="p-4 font-bold text-slate-600">Fecha</th>
                    <th className="p-4 font-bold text-slate-600">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {submissions.map(s => (
                    <tr key={s._id} className="hover:bg-slate-50">
                      <td className="p-4">
                        <div className="font-bold">{s.userId?.name || 'Desconocido'}</div>
                        <div className="text-xs text-slate-400">{s.userId?.email}</div>
                      </td>
                      <td className="p-4">{s.templateId?.title || 'Formulario Eliminado'}</td>
                      <td className="p-4">{new Date(s.createdAt).toLocaleDateString()} {new Date(s.createdAt).toLocaleTimeString()}</td>
                      <td className="p-4">
                        <button
                          onClick={() => {
                            const template = s.templateId;
                            const answers = s.answers || {};

                            if (!template || !template.fields) {
                              return Swal.fire({ title: 'Respuestas', html: `<pre class="text-left text-xs bg-slate-100 p-2 rounded">${JSON.stringify(answers, null, 2)}</pre>` });
                            }

                            // Build Human Readable HTML
                            let html = '<div class="text-left space-y-4 max-h-[70vh] overflow-y-auto px-2 custom-scrollbar">';

                            template.fields.forEach(field => {
                              if (field.type === 'header') {
                                html += `<div class="font-bold border-b border-slate-200 pb-1 mt-6 text-korion-900 uppercase text-xs tracking-wider flex items-center gap-2">
                                  ${field.label}
                                </div>`;
                              } else if (field.type === 'paragraph') {
                                // Ignore paragraphs in results usually, or show as info
                              } else {
                                const val = answers[field.label];
                                const hasValue = val !== undefined && val !== null && val !== '';

                                html += `<div class="py-2">
                                  <div class="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">${field.label}</div>
                                  <div class="text-sm font-medium ${hasValue ? 'text-slate-800' : 'text-slate-300 italic'}">
                                    ${Array.isArray(val) ? val.join(', ') : (val || 'Sin respuesta')}
                                  </div>
                                </div>`;
                              }
                            });

                            html += '</div>';

                            Swal.fire({
                              title: template.title,
                              html: html,
                              width: '600px',
                              confirmButtonColor: '#0f172a',
                              confirmButtonText: 'Cerrar'
                            });
                          }}
                          className="text-blue-600 font-bold hover:bg-blue-50 px-3 py-1 rounded transition-colors"
                        >
                          Ver Respuestas
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {submissions.length === 0 && <p className="p-8 text-center text-slate-400">No hay resultados aún.</p>}
            </div>
          </>
        )}

        {/* === VISTA CLIENTES === */}
        {activeTab === 'users' && (
          <>
            <h1 className="text-3xl font-bold text-korion-900 mb-8">Clientes Registrados</h1>
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="p-4 font-bold text-slate-600">Nombre</th>
                    <th className="p-4 font-bold text-slate-600">Email</th>
                    <th className="p-4 font-bold text-slate-600">Rol</th>
                    <th className="p-4 font-bold text-slate-600">Fecha Registro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map(u => (
                    <tr key={u._id} className="hover:bg-slate-50">
                      <td className="p-4 font-bold text-slate-800">{u.name}</td>
                      <td className="p-4 text-slate-600">{u.email}</td>
                      <td className="p-4"><span className={`px-2 py-1 rounded text-xs uppercase font-bold ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100'}`}>{u.role}</span></td>
                      <td className="p-4">{new Date(u.createdAt || Date.now()).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {users.length === 0 && <p className="p-8 text-center text-slate-400">No hay usuarios registrados.</p>}
            </div>
          </>
        )}

      </main>
    </div >
  );
};

export default AdminPanel;
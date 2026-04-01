import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios'; // Make sure this path is correct
import Swal from 'sweetalert2';
import { Save, Plus, Trash2, ArrowLeft, GripVertical } from 'lucide-react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

const quillModules = {
    toolbar: [
        ['bold', 'italic', 'underline'],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }],
        ['clean']
    ]
};

const FormEditor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        themeColor: '#2563eb',
        fields: []
    });

    const isNew = id === 'new';

    useEffect(() => {
        if (!isNew) {
            fetchTemplate();
        } else {
            setLoading(false);
        }
    }, [id]);

    const fetchTemplate = async () => {
        try {
            const { data } = await api.get(`/templates/${id}`);
            // Ensure compatibility with old records
            setFormData({ ...data, themeColor: data.themeColor || '#2563eb' });
        } catch (error) {
            console.error(error);
            Swal.fire('Error', 'No se pudo cargar la plantilla', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleHeaderChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleColorChange = (e) => {
        setFormData({ ...formData, themeColor: e.target.value });
    };

    const handleFieldChange = (index, key, value) => {
        if (formData.fields[index][key] === value) return; // Prevent loop
        const updatedFields = [...formData.fields];
        updatedFields[index] = { ...updatedFields[index], [key]: value };
        setFormData(prev => ({ ...prev, fields: updatedFields }));
    };

    const handleOptionsChange = (index, value) => {
        // Convert comma-separated string to array
        const optionsArray = value.split(',').map(opt => opt.trim()).filter(opt => opt !== '');
        const updatedFields = [...formData.fields];
        updatedFields[index] = { ...updatedFields[index], options: optionsArray };
        setFormData(prev => ({ ...prev, fields: updatedFields }));
    };

    const addField = () => {
        setFormData(prev => ({
            ...prev,
            fields: [...(prev.fields || []), { label: 'Nuevo Campo', type: 'text', required: false }]
        }));

        // Scroll to bottom to show new field
        setTimeout(() => {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }, 100);
    };

    const removeField = (index) => {
        const updatedFields = formData.fields.filter((_, i) => i !== index);
        setFormData({ ...formData, fields: updatedFields });
    };

    // Drag and Drop Handlers
    const handleDragStart = (e, index) => {
        e.dataTransfer.setData('fieldIndex', index);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e) => {
        e.preventDefault(); // Necessary to allow dropping
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, dropIndex) => {
        e.preventDefault();
        const dragIndex = parseInt(e.dataTransfer.getData('fieldIndex'));

        if (dragIndex === dropIndex) return;

        const updatedFields = [...formData.fields];
        const [movedField] = updatedFields.splice(dragIndex, 1);
        updatedFields.splice(dropIndex, 0, movedField);

        setFormData({ ...formData, fields: updatedFields });
    };

    const handleSave = async () => {
        try {
            if (isNew) {
                await api.post('/templates', formData);
                Swal.fire('Creado', 'Plantilla creada con éxito', 'success');
            } else {
                await api.put(`/templates/${id}`, formData);
                Swal.fire('Actualizado', 'Plantilla actualizada con éxito', 'success');
            }
            navigate('/admin');
        } catch (error) {
            console.error(error);
            Swal.fire('Error', 'No se pudo guardar', 'error');
        }
    };

    if (loading) return <div className="p-10 text-center">Cargando editor...</div>;

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-20 px-4 md:px-8">
            <div className="max-w-5xl mx-auto">

                {/* Header Actions */}
                <div className="flex items-center justify-between mb-6">
                    <button onClick={() => navigate('/admin')} className="flex items-center text-slate-600 hover:text-slate-900 font-medium">
                        <ArrowLeft size={20} className="mr-2" /> Volver al Panel
                    </button>
                    <button onClick={handleSave} className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-colors">
                        <Save size={20} className="mr-2" /> Guardar Cambios
                    </button>
                </div>

                {/* Main Editor Card */}
                <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden mb-8">

                    {/* General Settings */}
                    <div className="p-6 border-b border-slate-100 bg-slate-50">
                        <h2 className="text-lg font-bold text-slate-800 mb-4">Configuración General y Estilo</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-600 mb-1">Título del Formulario</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleHeaderChange}
                                        className="w-full border border-slate-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-600 mb-1">Descripción</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleHeaderChange}
                                        className="w-full border border-slate-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                        rows="2"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-600 mb-1">Color del Tema</label>
                                <div className="flex items-center gap-4">
                                    <input type="color" name="themeColor" value={formData.themeColor} onChange={handleColorChange} className="h-10 w-20 rounded cursor-pointer border border-slate-300" />
                                    <span className="text-sm text-slate-500">{formData.themeColor}</span>
                                </div>
                                <p className="text-xs text-slate-400 mt-2">Este color se usará en encabezados y bordes.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Fields Editor */}
                <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 min-h-[400px]">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-bold text-slate-800">Campos del Formulario ({formData.fields.length})</h2>
                        <button onClick={addField} className="flex items-center text-blue-600 hover:text-blue-800 font-bold text-sm bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg border border-blue-200 transition-colors">
                            <Plus size={16} className="mr-1" /> Agregar Campo
                        </button>
                    </div>

                    <div className="space-y-4">
                        {formData.fields.map((field, idx) => (
                            <div
                                key={idx}
                                draggable
                                onDragStart={(e) => handleDragStart(e, idx)}
                                onDragOver={handleDragOver}
                                onDrop={(e) => handleDrop(e, idx)}
                                className="flex items-start gap-3 p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow bg-slate-50 cursor-move"
                            >
                                <div className="mt-2 text-slate-400">
                                    <GripVertical size={20} />
                                </div>

                                <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-3">
                                    {/* Label */}
                                    <div className="md:col-span-4">
                                        <label className="block text-xs font-bold text-slate-500 mb-1">
                                            {field.type === 'paragraph' ? 'Contenido (Texto Rico)' : 'Etiqueta (Label)'}
                                        </label>

                                        {field.type === 'paragraph' ? (
                                            <ReactQuill
                                                theme="snow"
                                                value={field.label}
                                                onChange={(val) => handleFieldChange(idx, 'label', val)}
                                                modules={quillModules}
                                                className="bg-white"
                                            />
                                        ) : (
                                            <input
                                                type="text"
                                                value={field.label}
                                                onChange={(e) => handleFieldChange(idx, 'label', e.target.value)}
                                                className="w-full border border-slate-300 rounded px-2 py-1.5 text-sm focus:border-blue-500 outline-none"
                                            />
                                        )}
                                    </div>

                                    {/* Type */}
                                    <div className="md:col-span-3">
                                        <label className="block text-xs font-bold text-slate-500 mb-1">Tipo</label>
                                        <select
                                            value={field.type}
                                            onChange={(e) => handleFieldChange(idx, 'type', e.target.value)}
                                            className="w-full border border-slate-300 rounded px-2 py-1.5 text-sm focus:border-blue-500 outline-none bg-white"
                                        >
                                            <option value="text">Texto Corto</option>
                                            <option value="textarea">Texto Largo</option>
                                            <option value="number">Número</option>
                                            <option value="date">Fecha</option>
                                            <option value="email">Email</option>
                                            <option value="select">Selección (Dropdown)</option>
                                            <option value="radio">Radio Buttons</option>
                                            <option value="checkbox">Checkbox</option>
                                            <option value="header">Título (Sección)</option>
                                            <option value="paragraph">Párrafo (Nota)</option>
                                        </select>
                                    </div>

                                    {/* Extra Options based on type */}
                                    <div className="md:col-span-4">
                                        {['select', 'radio', 'checkbox'].includes(field.type) ? (
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1">Opciones (separadas por coma)</label>
                                                <input
                                                    type="text"
                                                    value={field.options ? field.options.join(', ') : ''}
                                                    onChange={(e) => handleOptionsChange(idx, e.target.value)}
                                                    placeholder="Si, No, Tal vez"
                                                    className="w-full border border-slate-300 rounded px-2 py-1.5 text-sm focus:border-blue-500 outline-none"
                                                />
                                            </div>
                                        ) : field.type === 'header' ? (
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 mb-1">Icono (Lucide)</label>
                                                <input
                                                    type="text"
                                                    value={field.icon || ''}
                                                    onChange={(e) => handleFieldChange(idx, 'icon', e.target.value)}
                                                    placeholder="Lock, Sun, Tv..."
                                                    className="w-full border border-slate-300 rounded px-2 py-1.5 text-sm focus:border-blue-500 outline-none"
                                                />
                                            </div>
                                        ) : (
                                            <div className="flex items-center pt-6">
                                                <label className="flex items-center text-sm text-slate-600 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={field.required || false}
                                                        onChange={(e) => handleFieldChange(idx, 'required', e.target.checked)}
                                                        className="mr-2 rounded accent-blue-600 w-4 h-4"
                                                    />
                                                    Obligatorio
                                                </label>
                                            </div>
                                        )}
                                    </div>

                                    {/* Delete Action */}
                                    <div className="md:col-span-1 flex items-end justify-center pb-1">
                                        <button
                                            onClick={() => removeField(idx)}
                                            className="text-red-400 hover:text-red-600 p-1 rounded hover:bg-red-50 transition-colors"
                                            title="Eliminar Campo"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {formData.fields.length === 0 && (
                        <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-lg">
                            <p className="text-slate-400 mb-4">No hay campos en este formulario.</p>
                            <button onClick={addField} className="text-blue-600 font-bold hover:underline">Agregar el primer campo</button>
                        </div>
                    )}
                </div>

                {/* Add Field Button at Bottom (Better Accessibility) */}
                {formData.fields.length > 0 && (
                    <div className="mt-4 mb-10 flex justify-center">
                        <button onClick={addField} className="flex items-center bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold py-3 px-8 rounded-full border border-blue-200 shadow-sm transition-colors">
                            <Plus size={20} className="mr-2" />
                            Agregar Nuevo Campo al Final
                        </button>
                    </div>
                )}

            </div>
        </div>

    );
};

export default FormEditor;

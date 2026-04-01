import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Swal from 'sweetalert2';
import { CheckCircle, Lock, Sun, Tv, Trees, Info, User, Plus, Key, Smile, Coffee, Bell } from 'lucide-react';

const IconMap = {
    Lock, Sun, Tv, Trees, Info, User, Plus, Key, Smile, Coffee, Bell
};

const FormRenderer = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [template, setTemplate] = useState(null);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const fetchTemplate = async () => {
            try {
                const { data } = await api.get(`/templates/${id}`);
                setTemplate(data);
            } catch (error) {
                console.error(error);
                Swal.fire('Error', 'No se pudo cargar el formulario', 'error');
            } finally {
                setLoading(false);
            }
        };
        fetchTemplate();
    }, [id]);

    // Auto-fill Date
    useEffect(() => {
        if (template) {
            const dateField = template.fields.find(f => f.label === 'Fecha');
            if (dateField && !answers['Fecha']) {
                const today = new Date().toISOString().split('T')[0];
                setAnswers(prev => ({ ...prev, 'Fecha': today }));
            }
        }
    }, [template]);

    // Handle Input Change
    const handleChange = (label, value) => {
        setAnswers(prev => ({ ...prev, [label]: value }));
    };

    // Handle Submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        // 1. Validate User
        if (!user) {
            return navigate(`/register?redirect=/fill/${id}`);
        }
        if (!user.id && !user._id) {
            Swal.fire('Error', 'Error de sesión. Por favor recargue la página o inicie sesión nuevamente.', 'error');
            return;
        }

        // 2. Validate Required Fields (Manual Validation to avoid browser focus issues)
        const missingFields = template.fields.filter(f => {
            if (!f.required) return false;
            const val = answers[f.label];
            if (val === undefined || val === null || val === '') return true;
            if (Array.isArray(val) && val.length === 0) return true;
            return false;
        }).map(f => f.label);

        if (missingFields.length > 0) {
            Swal.fire({
                title: 'Campos Faltantes',
                html: `<p>Por favor complete los siguientes campos:</p><ul class="text-left mt-2 text-sm text-red-600 list-disc pl-5">${missingFields.map(f => `<li>${f}</li>`).join('')}</ul>`,
                icon: 'warning',
                confirmButtonColor: '#0f172a'
            });
            return;
        }

        try {
            await api.post('/submissions', {
                templateId: id,
                userId: user.id || user._id,
                answers
            });

            // Redirect to Home with success state to show modal there
            navigate('/', { state: { submissionSuccess: true } });

        } catch (error) {
            console.error(error);
            Swal.fire('Error', 'Error al enviar el formulario', 'error');
        }
    };

    // Memoize sections to prevent expensive recalculation on every render (keystroke)
    const sections = React.useMemo(() => {
        if (!template) return [];

        const secs = [];
        let currentSection = { title: null, icon: null, fields: [] };

        template.fields.forEach(f => {
            if (f.type === 'header') {
                if (currentSection.fields.length > 0) secs.push(currentSection);
                currentSection = { title: f.label, icon: f.icon, fields: [] };
            } else {
                currentSection.fields.push(f);
            }
        });
        if (currentSection.fields.length > 0) secs.push(currentSection);
        return secs;
    }, [template]);

    if (loading) return <div className="p-10 text-center">Cargando formulario...</div>;
    if (!template) return <div className="p-10 text-center">Formulario no encontrado.</div>;

    if (submitted) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
                <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-korion-900 mb-2">¡Gracias!</h2>
                    <p className="text-slate-600 mb-6">Tu respuesta ha sido guardada correctamente.</p>
                    <button onClick={() => navigate('/')} className="bg-korion-900 text-white font-bold py-2 px-6 rounded-lg hover:bg-korion-800">
                        Volver al Inicio
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 pb-20 pt-16 font-sans">
            {/* Header / Encabezado Match */}
            <header className="bg-slate-900 text-white py-6 mb-8 shadow-lg">
                <div className="max-w-4xl mx-auto px-6 flex justify-between items-center">
                    <div>
                        <h1 className="text-xl md:text-2xl font-bold uppercase tracking-wide">{template.title}</h1>
                        <p className="text-slate-400 text-xs md:text-sm mt-1">{template.description || "Versión Final - Residencia Inteligente"}</p>
                    </div>
                    <div className="text-right hidden md:block">
                        <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">Integradores Certificados</p>
                    </div>
                </div>
            </header>

            <div className="max-w-4xl mx-auto px-6">

                <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    {sections.map((section, sIdx) => {
                        const IconCmp = section.icon ? IconMap[section.icon] : null;
                        // Logic to determine grid span
                        // Default: Full width (col-span-2)
                        // If title contains "ADMIN" or "Credencial": Half width (col-span-1)
                        const isHalfWidth = section.title && (
                            section.title.includes('ADMIN') ||
                            section.title.includes('Credencial')
                        );

                        return (
                            <div key={sIdx} className={`bg-white p-6 rounded-lg shadow-md border border-slate-200 section-card card-accent border-t-4 relative overflow-hidden ${isHalfWidth ? 'col-span-1' : 'col-span-1 md:col-span-2'}`}
                                style={{ borderTopColor: template.themeColor || '#2563eb' }}
                            >
                                {section.title && (
                                    <div className="flex items-center space-x-2 mb-6 p-2 rounded text-slate-800 border-b-2"
                                        style={{ borderColor: `${template.themeColor || '#2563eb'}40` }} // 25% opacity for border
                                    >
                                        {IconCmp && <IconCmp className="w-6 h-6" style={{ color: template.themeColor || '#2563eb' }} />}
                                        <h2 className="text-xl font-bold">{section.title}</h2>
                                    </div>
                                )}

                                <div className="space-y-6">
                                    {section.fields.map((field, idx) => (
                                        <div key={idx}>
                                            {field.type === 'paragraph' ? (
                                                <div
                                                    className="bg-blue-50 border-l-4 p-4 rounded-r-lg"
                                                    style={{ borderLeftColor: template.themeColor || '#2563eb' }}
                                                >
                                                    <div
                                                        className="text-sm text-slate-700 break-words whitespace-normal"
                                                        dangerouslySetInnerHTML={{ __html: field.label }}
                                                    />
                                                </div>
                                            ) : (
                                                <>
                                                    <label className="block text-sm font-semibold text-slate-600 mb-2 uppercase tracking-wide">
                                                        {field.label} {field.required && <span className="text-red-500">*</span>}
                                                    </label>

                                                    {field.type === 'textarea' ? (
                                                        <textarea
                                                            required={field.required}
                                                            className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-sm focus:border-blue-500 outline-none transition-colors"
                                                            rows="3"
                                                            onChange={(e) => handleChange(field.label, e.target.value)}
                                                        ></textarea>
                                                    ) : field.type === 'select' ? (
                                                        <div className="relative">
                                                            <select
                                                                required={field.required}
                                                                className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:border-blue-500 outline-none appearance-none shadow-sm"
                                                                onChange={(e) => handleChange(field.label, e.target.value)}
                                                            >
                                                                <option value="">Seleccione una opción...</option>
                                                                {field.options && field.options.map((opt, i) => (
                                                                    <option key={i} value={opt}>{opt}</option>
                                                                ))}
                                                            </select>
                                                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
                                                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                                                            </div>
                                                        </div>
                                                    ) : field.type === 'checkbox' ? (
                                                        <div className="space-y-3">
                                                            {field.options && field.options.map((opt, i) => {
                                                                const isChecked = answers[field.label]?.includes(opt) || false;
                                                                const themeColor = template.themeColor || '#2563eb';

                                                                return (
                                                                    <label key={i} className="cursor-pointer block group">
                                                                        <input
                                                                            type="checkbox"
                                                                            name={field.label}
                                                                            value={opt}
                                                                            checked={isChecked}
                                                                            onChange={(e) => {
                                                                                const val = e.target.value;
                                                                                const current = answers[field.label] || [];
                                                                                const newValues = e.target.checked
                                                                                    ? [...current, val]
                                                                                    : current.filter(v => v !== val);
                                                                                handleChange(field.label, newValues);
                                                                            }}
                                                                            className="sr-only"
                                                                        />
                                                                        <div
                                                                            className="border p-4 rounded-lg flex items-center transition-all hover:bg-slate-50 shadow-sm"
                                                                            style={{
                                                                                borderColor: isChecked ? themeColor : '#cbd5e1',
                                                                                backgroundColor: isChecked ? `${themeColor}10` : 'white',
                                                                                color: isChecked ? themeColor : 'inherit'
                                                                            }}
                                                                        >
                                                                            <div
                                                                                className="w-5 h-5 rounded border mr-3 flex items-center justify-center transition-colors"
                                                                                style={{
                                                                                    backgroundColor: isChecked ? themeColor : 'white',
                                                                                    borderColor: isChecked ? themeColor : '#cbd5e1'
                                                                                }}
                                                                            >
                                                                                {isChecked && (
                                                                                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7"></path>
                                                                                    </svg>
                                                                                )}
                                                                            </div>
                                                                            <span className={`text-sm ${isChecked ? 'font-bold' : 'font-medium text-slate-600'}`}>
                                                                                {opt}
                                                                            </span>
                                                                        </div>
                                                                    </label>
                                                                );
                                                            })}
                                                        </div>
                                                    ) : field.type === 'radio' ? (
                                                        <div className="space-y-3">
                                                            {field.options && field.options.map((opt, i) => {
                                                                const isSelected = answers[field.label] === opt;
                                                                const themeColor = template.themeColor || '#2563eb';

                                                                return (
                                                                    <label key={i} className="cursor-pointer block group">
                                                                        <input
                                                                            type="radio"
                                                                            name={field.label}
                                                                            value={opt}
                                                                            checked={isSelected}
                                                                            required={field.required}
                                                                            onChange={(e) => handleChange(field.label, e.target.value)}
                                                                            className="sr-only"
                                                                        />
                                                                        <div
                                                                            className="border p-4 rounded-lg flex items-center transition-all hover:bg-slate-50 shadow-sm"
                                                                            style={{
                                                                                borderColor: isSelected ? themeColor : '#cbd5e1',
                                                                                backgroundColor: isSelected ? `${themeColor}10` : 'white',
                                                                                color: isSelected ? themeColor : 'inherit'
                                                                            }}
                                                                        >
                                                                            <div
                                                                                className="w-5 h-5 rounded-full border mr-3 flex items-center justify-center transition-colors"
                                                                                style={{
                                                                                    backgroundColor: 'white',
                                                                                    borderColor: isSelected ? themeColor : '#cbd5e1'
                                                                                }}
                                                                            >
                                                                                {isSelected && (
                                                                                    <div
                                                                                        className="w-2.5 h-2.5 rounded-full animate-in zoom-in duration-200"
                                                                                        style={{ backgroundColor: themeColor }}
                                                                                    ></div>
                                                                                )}
                                                                            </div>
                                                                            <span className={`text-sm ${isSelected ? 'font-bold' : 'font-medium text-slate-600'}`}>
                                                                                {opt}
                                                                            </span>
                                                                        </div>
                                                                    </label>
                                                                );
                                                            })}
                                                        </div>
                                                    ) : (
                                                        <input
                                                            type={field.type}
                                                            required={field.required}
                                                            className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm focus:border-blue-500 outline-none shadow-sm transition-all"
                                                            placeholder="Escriba aquí..."
                                                            onChange={(e) => handleChange(field.label, e.target.value)}
                                                        />
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}


                    <div className="pt-4">
                        <button
                            type="submit"
                            className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-transform hover:scale-105 shadow-lg mx-auto block"
                        >
                            Enviar Respuestas
                        </button>
                    </div>
                </form>
            </div >
        </div >
    );
};

export default FormRenderer;

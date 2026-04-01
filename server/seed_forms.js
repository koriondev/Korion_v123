const mongoose = require('mongoose');
const FormTemplate = require('./models/FormTemplate');

mongoose.connect('mongodb://127.0.0.1:27017/korion_db')
    .then(async () => {
        console.log('Connected to MongoDB for Seeding...');

        const templates = [
            {
                title: "Protocolo de Definición de Automatización (Completo)",
                description: "Formulario oficial para definición de automatización residencial y preferencias del cliente.",
                themeColor: "#2563eb",
                fields: [
                    { label: "Datos Generales", type: "header", icon: "Info" },
                    { label: "Familia / Proyecto (Ej: Familia Pérez)", type: "text", required: true },
                    { label: "Fecha", type: "date", required: true },

                    { label: "NOTAS IMPORTANTES PARA EL CLIENTE", type: "header", icon: "Info" },
                    { label: "<strong>Fase de Aprendizaje Mutuo:</strong> Durante las primeras 2 a 3 semanas, el sistema estará en \"período de adaptación\". Usted aprenderá los comandos y la casa \"aprenderá\" sus rutinas para ajustar sensores.<br><br><strong>Seguridad y Credenciales:</strong> Al finalizar la instalación, se le entregará un Manual de Uso Físico y Digital. En él encontrará ejemplos de uso, explicaciones detalladas, todas las contraseñas, usuarios y métodos para cambiarlos usted misma. No es necesario memorizar nada ahora.", type: "paragraph" },
                    { label: "Credenciales de Acceso", type: "header", icon: "Key" },
                    { label: "Correo Electrónico", type: "text", required: true },
                    { label: "Contraseña", type: "text", required: true },
                    { label: "Código de Acceso Cerradura", type: "text", required: true },

                    { label: "1. Gestión de Accesos y Seguridad", type: "header", icon: "Lock" },
                    { label: "Requisito de Seguridad: 8 caracteres, letras y números, 1 Mayúscula (Ej: Casa2026).", type: "paragraph" },
                    { label: "1.1. USUARIOS DEL SISTEMA", type: "paragraph" },

                    { label: "ADMIN 1 (Credencial Principal)", type: "header", icon: "User" },
                    { label: "Nombre de Usuario", type: "text", required: true },
                    { label: "PIN de Acceso", type: "text", required: true },

                    { label: "ADMIN 2 (Credencial Secundaria)", type: "header", icon: "Plus" },
                    { label: "Nombre de Usuario", type: "text", required: false },
                    { label: "PIN de Acceso", type: "text", required: false },

                    { label: "1.2. Closet de Seguridad (Baño Principal)", type: "header", icon: "Key" },
                    { label: "Pin de puerta del closet", type: "text", required: false },

                    { label: "2. Lógica Global: \"Iluminación de Seguimiento\"", type: "header", icon: "Sun" },
                    { label: "Esta lógica aplica en toda la casa. Las luces le siguen y se apagan solas al dejar la zona.", type: "paragraph" },
                    { label: "Preferencia Lógica Global", type: "radio", options: ["Acepto la lógica de seguimiento (Recomendado)", "Prefiero control manual (Interruptor o Voz únicamente)"], required: true },

                    { label: "ZONA 1: NIVEL 2 (Área Privada)", type: "header", icon: "Home" },

                    { label: "1.1. Baño Principal", type: "header" },
                    { label: "A. El Sanitario", type: "radio", options: ["Automático (Sensor)", "Comando de Voz"], required: true },
                    { label: "B. Zona Lavamanos (Al entrar)", type: "select", options: ["Luz Espejo", "Luz Lavamanos Techo", "Luz Fuerte Central", "Luz Ventanal", "Solo por Voz ('Alexa, enciende el espejo')"], required: true },
                    { label: "C. Escena \"Tina / Relax\"", type: "checkbox", options: ["Luz Tina", "Luz Estante Tina", "Luz Estante Ducha", "Solo por Voz ('Alexa, modo Spa')"], required: false },

                    { label: "1.2. Habitación Principal", type: "header" },
                    { label: "A. Cortinas", type: "radio", options: ["Automático: 00:00 AM abrir / 00:00 PM cerrar.", "Por Voz", "Híbrido"], required: true },
                    { label: "B. Brazo TV & Cortinas", type: "radio", options: ["Auto (TV ON)", "Por Voz"], required: true },
                    { label: "C. Balcón", type: "radio", options: ["Auto (Puerta+Noche)", "Solo Voz"], required: true },

                    { label: "NIÑOS HAB. A (1.3)", type: "header", icon: "Smile" },

                    { label: "A. Luz Armario", type: "radio", options: ["Automático", "Manual/Voz"], required: true },
                    { label: "B. Cortinas", type: "radio", options: ["7:00 AM (Sol)", "Manual"], required: true },
                    { label: "C. Iluminación", type: "radio", options: ["Modo Juego", "Modo Noche (Off)"], required: true },

                    { label: "NIÑOS HAB. B (1.4)", type: "header", icon: "Smile" },

                    { label: "A. Luz Armario", type: "radio", options: ["Automático", "Manual/Voz"], required: true },
                    { label: "B. Cortinas", type: "radio", options: ["7:00 AM (Sol)", "Manual"], required: true },
                    { label: "C. Iluminación", type: "radio", options: ["Modo Juego", "Modo Noche (Off)"], required: true },

                    { label: "1.5. Pasillo y Sala 2", type: "header" },
                    { label: "A. Tránsito Nocturno", type: "radio", options: ["Seguimiento (Pasillo + Sala)", "Solo Pasillo"], required: true },
                    { label: "B. Cortinas Sala 2", type: "radio", options: ["Auto (Cerrar atardecer)", "Por Voz"], required: true },

                    { label: "ZONA 2: NIVEL 1 (Área Social)", type: "header", icon: "Coffee" },

                    { label: "2.1. Escalera (Movimiento). Hardware: Luz Central y Luz Fuerte (No hay escalones).", type: "paragraph" },
                    { label: "Modo Escalera", type: "radio", options: ["Modo Completo: Encender Central + Fuerte", "Solo Central (Más suave)", "Solo Fuerte (Iluminación máxima)"], required: true },

                    { label: "2.2. Cocina Fría (Al entrar)", type: "radio", options: ["Meseta + Suave", "Todas (Fuerte+Suave+Meseta)", "Nada (Manual/Voz)"], required: true },
                    { label: "2.3. Comedor (Escena Cena)", type: "radio", options: ["Auto (Detectar sentados)", "Voz ('Hora de comer')"], required: true },

                    { label: "2.4. Sala TV (MODO CINE)", type: "header", icon: "Tv" },
                    { label: "Cierra cortinas, apaga Fuerte, Aire 21°C.", type: "paragraph" },
                    { label: "Activación Modo Cine", type: "radio", options: ["Voz ('Vamos a ver una peli')", "Auto (Al encender TV)", "Manual (App)"], required: true },

                    { label: "2.5. Sala Principal (Recepción)", type: "header" },
                    { label: "Bienvenida", type: "radio", options: ["Auto (Puerta/Parqueo)", "Voz ('Alexa, llegué')"], required: true },
                    { label: "Chimenea (Escena con luces visita)", type: "radio", options: ["Auto", "Voz ('Enciende chimenea')"], required: true },

                    { label: "ZONA 3: EXTERIORES Y APARCADO", type: "header", icon: "Trees" },

                    { label: "3.1. Garage", type: "header" },
                    { label: "Detección Coche", type: "text", required: false, label: "Detección Coche (Antes de bajar)" },
                    { label: "Movimiento", type: "text", required: false, label: "Movimiento (Al bajar y caminar)" },

                    { label: "3.2. Piscina (Luces Fijas)", type: "header" },
                    { label: "Luces Piscina", type: "radio", options: ["Horario (Anochecer - 12AM)", "Voz ('Enciende piscina')"], required: true },
                    { label: "Cascada", type: "radio", options: ["Presencia en Patio", "Voz ('Prende cascada')"], required: true },

                    { label: "NOTIFICACIONES Y ALEXA", type: "header", icon: "Bell" },
                    { label: "Seleccione qué quiere escuchar por los altavoces de la casa.", type: "paragraph" },
                    {
                        label: "Avisos de Seguridad", type: "checkbox", options: [
                            "Movimiento en piscina (Madrugada)",
                            "Puerta balcón abierta (Con aire ON)",
                            "Portón aparcado abierto > 5 min",
                            "Intento de acceso fallido en Cerradura",
                            "Detección de Humo / CO2",
                            "Fuga de Agua (Sensores de Inundación)",
                            "Ventana abierta al armar la alarma",
                            "Movimiento en Perímetro (Noche)",
                            "Timbre de puerta presionado",
                            "Cámara desconectada"
                        ], required: false
                    },
                    {
                        label: "Avisos de Estado y Rutina", type: "checkbox", options: [
                            "Bienvenida a casa (Saludo)",
                            "Alerta Bomba agua (Fuga)",
                            "'Modo Cine Activado' mensaje de voz",
                            "Lavadora/Secadora ha terminado",
                            "Riego Automático Iniciado/Terminado",
                            "Temperatura interior > 27°C o < 18°C",
                            "Calidad de aire interior baja",
                            "Consumo eléctrico excesivo (Alerta)",
                            "Internet desconectado / restaurado",
                            "Robot Aspirador atascado",
                            "Recordatorio: Sacar la basura (Días específicos)",
                            "Tanque de Gas / Agua bajo nivel",
                            "Batería baja en sensores",
                            "Luces encendidas sin movimiento > 1h",
                            "Hora de dormir (Aviso general)"
                        ], required: false
                    }
                ]
            },
            {
                title: "Cuestionario CCTV (Cámaras)",
                description: "Definición de requerimientos para sistema de videovigilancia.",
                fields: [
                    { label: "Ubicación del Proyecto", type: "text", required: true },
                    { label: "¿Tipo de Instalación?", type: "select", options: ["Residencial", "Comercial", "Industrial"], required: true },
                    { label: "¿Cuántos días de grabación requiere?", type: "number", required: true },
                    { label: "Áreas Críticas", type: "header" },
                    { label: "¿Necesita reconocimiento facial en entrada?", type: "select", options: ["Si", "No"], required: true },
                    { label: "¿Requiere cámaras con audio bidireccional?", type: "select", options: ["Si (Todas)", "Solo Entrada", "No"], required: true },
                    { label: "Descripción de áreas a cubrir", type: "textarea", required: false }
                ]
            },
            {
                title: "Control de Acceso",
                description: "Configuración de permisos y métodos de entrada.",
                fields: [
                    { label: "Datos de la Puerta Principal", type: "header" },
                    { label: "¿Método de entrada preferido?", type: "select", options: ["Huella", "Tarjeta RFID", "Código PIN", "Reconocimiento Facial", "App Móvil"], required: true },
                    { label: "¿Requiere video portero integrado?", type: "select", options: ["Si", "No"], required: true },
                    { label: "Usuarios y Permisos", type: "header" },
                    { label: "Cantidad estimada de usuarios", type: "number", required: true },
                    { label: "¿Requiere registros (logs) de entrada/salida?", type: "select", options: ["Si, detallado", "Solo alertas de error", "No"], required: true }
                ]
            }
        ];

        for (const t of templates) {
            // Upsert: Update if exists, Insert if not
            await FormTemplate.findOneAndUpdate({ title: t.title }, t, { upsert: true, new: true });
            console.log(`Upserted: ${t.title}`);
        }

        mongoose.connection.close();
    })
    .catch(err => {
        console.error(err);
        process.exit(1);
    });

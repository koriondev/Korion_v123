import axios from 'axios';

// Como configuramos el proxy en vite.config.js, usamos rutas relativas '/api'
// Esto funcionará tanto en local como en producción si Nginx está bien configurado.
const api = axios.create({
    baseURL: '/api', 
    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;
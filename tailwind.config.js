/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // ... tus fuentes y colores ...
      colors: {
        korion: {
          50: '#f2f7fc',
          100: '#e1edf7',
          500: '#4a8ac6',
          600: '#2F74B4',
          700: '#255d90',
          800: '#1f4a73',
          900: '#272D2D',
        }
      },
      // 👇 AQUÍ ESTÁ LA CLAVE DEL SCROLL
      animation: {
        'scroll': 'scroll 30s linear infinite', // Velocidad de 30s
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }, // Se mueve hacia la izquierda hasta la mitad
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
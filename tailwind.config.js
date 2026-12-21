// Mejora 30: Tailwind compilado (antes se calculaba en el móvil con el CDN).
// Después de cambiar clases en index.html: npm install (una vez) y npm run css
module.exports = {
    content: ['./index.html'],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
            },
            colors: {
                zinc: {
                    850: '#1f1f23',
                    925: '#111114',
                    950: '#09090b',
                }
            }
        }
    }
};

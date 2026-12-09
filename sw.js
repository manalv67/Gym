// IronLog: guarda la app en el teléfono para que abra sin internet.
// - index.html: primero internet (para recibir las actualizaciones); si no hay
//   conexión o tarda más de 3 s, la copia guardada.
// - Tailwind, Chart.js y la fuente: primero la copia guardada (no cambian).
// Al cambiar algo de este archivo, sube el número de CACHE.
const CACHE = 'ironlog-v14';
const NETWORK_TIMEOUT_MS = 3000;

// Dibujos de los ejercicios (Mejora 3): se guardan al instalar para verlos sin internet
const EXERCISE_IMAGES = [
    'prensa', 'press-de-pecho-en-maquina', 'aperturas-en-polea', 'aperturas-en-polea-alta', 'aperturas-en-polea-baja',
    'press-inclinado-con-mancuernas', 'press-banca-en-multipower', 'flexiones',
    'crunch-en-maquina', 'elevacion-de-rodillas-silla', 'extension-de-cuadriceps',
    'gemelos-en-prensa', 'aductores-en-maquina', 'abductores-en-maquina',
    'curl-femoral-sentado', 'curl-femoral-tumbado', 'jalon-agarre-neutro',
    'jalon-agarre-prono-abierto', 'pullover-en-polea', 'remo-sentado-en-maquina',
    'remo-sentado-en-polea', 'remo-a-una-mano-con-mancuerna', 'hiperextensiones-en-maquina',
    'triceps-en-polea-barra-recta', 'extension-de-triceps-en-polea', 'patada-de-triceps-en-polea',
    'fondos-de-triceps', 'curl-de-biceps-con-mancuernas', 'curl-predicador-en-maquina',
    'curl-de-biceps-en-polea', 'press-de-hombro-en-maquina', 'elevaciones-laterales',
    'remo-al-menton', 'elevacion-frontal-con-disco', 'press-militar-en-multipower',
    'pajaros-con-mancuernas', 'press-inclinado-con-barra',
    'press-banca-con-barra', 'press-inclinado-en-multipower',
    'prensa-sentado-en-maquina', 'sentadilla-hack', 'jalon-en-maquina',
    'press-arnold', 'encogimientos-con-mancuernas', 'triceps-en-polea-con-cuerda',
    'curl-martillo-con-mancuernas', 'hip-thrust-con-barra', 'extension-de-triceps',
    'patada-de-triceps-con-mancuerna', 'curl-predicador-con-mancuerna',
    'fondos-de-triceps-en-maquina',
    'eliptica'
].map(n => `./ejercicios/${n}.webp`);

const APP_SHELL = ['./', './index.html'];
const CDN_ASSETS = [
    'https://cdn.tailwindcss.com',
    'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js',
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
];

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        // cache: 'reload' = bajarlo de internet, no de la caché del navegador
        // (si no, al subir CACHE se puede guardar otra vez el dibujo antiguo)
        await cache.addAll(APP_SHELL.map(url => new Request(url, { cache: 'reload' })));
        // Si falta algún dibujo, la app se instala igual
        await Promise.all(EXERCISE_IMAGES.map(url => cache.add(new Request(url, { cache: 'reload' })).catch(() => {})));
        // Los de otros dominios se guardan uno a uno: si falla uno, no bloquea al resto
        await Promise.all(CDN_ASSETS.map(async url => {
            try {
                const res = await fetch(url, { mode: 'no-cors' });
                await cache.put(url, res);
            } catch (e) { /* se guardará la próxima vez que se use */ }
        }));
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
        await self.clients.claim();
    })());
});

function isAppPage(request) {
    const url = new URL(request.url);
    return request.mode === 'navigate' ||
        (url.origin === self.location.origin && /\/(index\.html)?$/.test(url.pathname));
}

async function networkFirst(request) {
    const cache = await caches.open(CACHE);
    try {
        const res = await Promise.race([
            fetch(request),
            new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), NETWORK_TIMEOUT_MS))
        ]);
        if (res && res.ok) cache.put('./index.html', res.clone());
        return res;
    } catch (e) {
        return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
    }
}

async function cacheFirst(request) {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(request, { ignoreVary: true });
    if (hit) return hit;
    try {
        const res = await fetch(request);
        // Guarda también lo que se pide después (los archivos de la fuente, por ejemplo)
        if (res && (res.ok || res.type === 'opaque')) cache.put(request, res.clone());
        return res;
    } catch (e) {
        return Response.error();
    }
}

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    if (!/^https?:$/.test(url.protocol)) return;
    event.respondWith(isAppPage(request) ? networkFirst(request) : cacheFirst(request));
});

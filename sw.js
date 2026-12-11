// IronLog: guarda la app en el teléfono para que abra sin internet.
// - index.html: primero internet (para recibir las actualizaciones); si no hay
//   conexión o tarda más de 3 s, la copia guardada.
// - Tailwind, Chart.js y la fuente: primero la copia guardada (no cambian).
// Al cambiar algo de este archivo, sube el número de CACHE.
const CACHE = 'ironlog-v16';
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
    'eliptica', 'elevaciones-laterales-en-maquina'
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
        // Si falla una descarga, se copia la de la versión anterior (si la hay):
        // al activar se borra la caché vieja y no debe perderse la copia buena
        async function putOrKeepOld(url, download) {
            try {
                const res = await download();
                if (!res || (res.type !== 'opaque' && !res.ok)) throw new Error('descarga fallida');
                await cache.put(url, res);
            } catch (e) {
                const old = await caches.match(url, { ignoreVary: true });
                if (old) await cache.put(url, old);
            }
        }
        await Promise.all(EXERCISE_IMAGES.map(url => putOrKeepOld(url, () => fetch(new Request(url, { cache: 'reload' })))));
        await Promise.all(CDN_ASSETS.map(url => putOrKeepOld(url, () => fetch(url, { mode: 'no-cors' }))));
        // Sin Tailwind la app se ve sin diseño: mejor no instalar y seguir con la versión anterior
        if (!(await cache.match(CDN_ASSETS[0], { ignoreVary: true }))) throw new Error('falta Tailwind');
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        // Solo las cachés de IronLog: el dominio github.io es compartido con otras webs
        await Promise.all(keys.filter(k => k.startsWith('ironlog-') && k !== CACHE).map(k => caches.delete(k)));
        await self.clients.claim();
    })());
});

function isAppPage(request) {
    const url = new URL(request.url);
    return request.mode === 'navigate' ||
        (url.origin === self.location.origin && /\/(index\.html)?$/.test(url.pathname));
}

// Baja la página entera (no solo las cabeceras) y, si está bien, la guarda.
// Aunque llegue después de los 3 s, se guarda igual para la próxima vez.
function fetchAppPage(request) {
    return fetch(request).then(async res => {
        if (!res.ok) return res;
        const body = await res.blob();
        const full = new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
        const cache = await caches.open(CACHE);
        await cache.put('./index.html', full.clone());
        return full;
    });
}

async function networkFirst(network) {
    const cache = await caches.open(CACHE);
    const cached = async () => (await cache.match('./index.html')) || (await cache.match('./'));
    try {
        const res = await Promise.race([
            network,
            new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), NETWORK_TIMEOUT_MS))
        ]);
        // Una página de error de GitHub (404, 503…) no sustituye a la copia buena
        if (!res.ok) return (await cached()) || res;
        return res;
    } catch (e) {
        return (await cached()) || Response.error();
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
    if (isAppPage(request)) {
        const network = fetchAppPage(request);
        event.waitUntil(network.catch(() => {}));
        event.respondWith(networkFirst(network));
    } else {
        event.respondWith(cacheFirst(request));
    }
});

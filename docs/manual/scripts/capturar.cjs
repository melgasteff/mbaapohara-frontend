// Capturas del manual de usuario (tarea 4.6), en celular y en escritorio.
//
//   Requisitos: la API local con los datos de cargar-datos.mjs, el frontend en http://localhost:4200 (npm start) y
//   puppeteer-core instalado fuera del proyecto (no es una dependencia del frontend):
//     npm install --prefix /ruta/aparte puppeteer-core@24.10.0
//     NODE_PATH=/ruta/aparte/node_modules node docs/manual/scripts/capturar.cjs [filtro]
//   CHROME_PATH elige el navegador (por defecto /usr/bin/google-chrome). Con un filtro, solo las capturas cuyo
//   nombre lo contiene. Las imágenes van a docs/manual/capturas/.
const path = require('node:path');
const fs = require('node:fs');
const puppeteer = require('puppeteer-core');

const FRONT = process.env.FRONT_URL ?? 'http://localhost:4200';
const API = process.env.API_URL ?? 'http://localhost:3000';
const CHROME = process.env.CHROME_PATH ?? '/usr/bin/google-chrome';
const OUT = path.join(__dirname, '..', 'capturas');
const PASSWORD = 'Demo-Manual-2026!';
const MAX_ALTO = 2600; // alto máximo de una captura de página completa, en píxeles CSS

const VISTAS = {
    celular: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    escritorio: { width: 1440, height: 900, deviceScaleFactor: 1 },
};

let ip = 200;
async function session(email) {
    const headers = { 'Content-Type': 'application/json', 'X-Forwarded-For': `10.9.0.${ip++}` };
    const login = await fetch(`${API}/auth/login`, { method: 'POST', headers, body: JSON.stringify({ email, password: PASSWORD }) });
    const { accessToken } = await login.json();
    const me = await fetch(`${API}/users/me`, { headers: { Authorization: `Bearer ${accessToken}` } });
    const account = await me.json();
    return { token: accessToken, account: { id: account.id, email: account.email, rol: account.rol, estado: account.estado } };
}

async function companyId(nombre) {
    const res = await fetch(`${API}/companies?q=${encodeURIComponent(nombre)}&pageSize=5`);
    return (await res.json()).data.find((e) => e.nombre === nombre).id;
}

async function main() {
    const filtro = process.argv[2] ?? '';
    fs.mkdirSync(OUT, { recursive: true });
    const tekopora = await companyId('Supermercados Tekoporã');
    const yvyra = await companyId('Agroganadera Yvyrá Ñu');
    const resenaTekopora = (await (await fetch(`${API}/reviews?empresa=${tekopora}&pageSize=1`)).json()).data[0].id;
    // Borrador ficticio de trabajador01 para mostrar los pasos 2 a 4 del asistente (se guarda en localStorage).
    const colegio = await companyId('Colegio Arandu Rape');
    const oficinas = await (await fetch(`${API}/companies/${colegio}/offices`)).json();
    const idLocal = (oficinas.data ?? oficinas)[0].id;
    const codigos = (await (await fetch(`${API}/criteria`)).json()).flatMap((c) => c.items.map((i) => i.codigo));
    const valores = ['SI', 'SI', 'EN_PARTE', 'SI', 'NO', 'SI', 'NO_SABE'];
    const todas = Object.fromEntries(codigos.map((c, i) => [c, valores[i % valores.length]]));
    const borrador = (paso) => ({
        paso, empresa: { id: colegio, nombre: 'Colegio Arandu Rape' }, idLocal, cargo: 'Docente', situacion: 'ACTUAL',
        ultimoAnio: null, tipoContrato: 2, modalidad: 1,
        respuestas: paso === 3 ? Object.fromEntries(Object.entries(todas).slice(0, 11)) : paso > 3 ? todas : {},
        calificacion: paso > 3 ? 4 : null,
        loBueno: paso > 3 ? 'El clima entre docentes es muy bueno y la dirección escucha las propuestas para mejorar las clases.' : '',
        aMejorar: paso > 3 ? 'Las horas de planificación no se pagan y el contrato se renueva año a año, sin saber si sigue.' : '',
    });
    const sesiones = {
        trabajador: await session('trabajador01@demo.mbaapohara.test'),
        admin: await session('admin@demo.mbaapohara.test'),
    };

    // [nombre, ruta, quién, vistas, preparar(page) opcional]
    const CAPTURAS = [
        ['01-inicio', '/', null, ['celular', 'escritorio']],
        ['02-directorio', '/empresas', null, ['celular', 'escritorio']],
        ['03-perfil-empresa', `/empresas/${tekopora}`, null, ['celular', 'escritorio']],
        ['04-perfil-pocas-resenas', `/empresas/${yvyra}`, null, ['celular']],
        ['05-panel', '/panel', null, ['celular', 'escritorio']],
        ['06-como-moderamos', '/como-moderamos', null, ['celular']],
        ['07-privacidad', '/privacidad', null, ['celular']],
        ['08-terminos', '/terminos', null, ['celular']],
        ['09-registro', '/registro', null, ['celular', 'escritorio']],
        ['10-ingresar', '/ingresar', null, ['celular']],
        ['11-solicitud-empresa', `/solicitud-revision?tipo=revision_resena&resena=${resenaTekopora}`, null, ['celular']],
        ['12-publicar', `/publicar?empresa=${tekopora}`, 'trabajador', ['celular', 'escritorio']],
        ['12b-publicar-paso2', '/publicar', 'trabajador', ['celular'], borrador(2)],
        ['12c-publicar-paso3', '/publicar', 'trabajador', ['celular', 'escritorio'], borrador(3)],
        ['12d-publicar-paso4', '/publicar', 'trabajador', ['celular', 'escritorio'], borrador(4)],
        ['12e-proponer-empresa', `/publicar/proponer?nombre=${encodeURIComponent('Panadería Ejemplo')}`, 'trabajador', ['celular', 'escritorio']],
        ['12f-proponer-local', `/publicar/proponer?empresa=${colegio}`, 'trabajador', ['celular']],
        ['13-mis-resenas', '/mis-resenas', 'trabajador', ['celular', 'escritorio']],
        ['14-mi-cuenta', '/mi-cuenta', 'trabajador', ['celular']],
        ['15-admin-moderacion', '/admin/moderacion', 'admin', ['escritorio', 'celular']],
        ['16-admin-reportes', '/admin/reportes', 'admin', ['escritorio']],
        ['17-admin-solicitudes', '/admin/solicitudes', 'admin', ['escritorio']],
        ['18-admin-empresas', '/admin/empresas', 'admin', ['escritorio']],
        ['19-admin-cargos', '/admin/cargos', 'admin', ['escritorio']],
        ['20-admin-criterios', '/admin/criterios', 'admin', ['escritorio']],
        ['21-admin-empresa-nueva', '/admin/empresas/nueva', 'admin', ['escritorio']],
    ].filter(([nombre]) => nombre.includes(filtro));

    const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--lang=es-PY'] });
    try {
        for (const [nombre, ruta, quien, vistas, draft] of CAPTURAS) {
            for (const vista of vistas) {
                const page = await browser.newPage();
                await page.setViewport(VISTAS[vista]);
                if (quien) {
                    const valor = JSON.stringify(sesiones[quien]);
                    await page.evaluateOnNewDocument((v) => sessionStorage.setItem('mbaapohara.sesion', v), valor);
                    const clave = `mbaapohara.borrador.${sesiones[quien].account.id}`;
                    const guardado = draft ? JSON.stringify({ version: 1, borrador: draft }) : null;
                    await page.evaluateOnNewDocument((k, v) => (v ? localStorage.setItem(k, v) : localStorage.removeItem(k)), clave, guardado);
                }
                await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
                await page.goto(FRONT + ruta, { waitUntil: 'networkidle0', timeout: 60000 });
                await page.evaluate(() => document.fonts.ready);
                await new Promise((r) => setTimeout(r, 600));
                const alto = await page.evaluate(() => document.documentElement.scrollHeight);
                const archivo = path.join(OUT, `${nombre}-${vista}.png`);
                if (vista === 'celular' && alto > VISTAS.celular.height) {
                    // Se agranda la ventana en vez de recortar: así las barras fijas quedan abajo y no en el medio.
                    await page.setViewport({ ...VISTAS.celular, height: Math.min(alto, MAX_ALTO) });
                    await new Promise((r) => setTimeout(r, 400));
                    await page.screenshot({ path: archivo });
                } else {
                    await page.screenshot({ path: archivo });
                }
                console.log(`${nombre}-${vista}.png (${ruta})`);
                await page.close();
            }
        }
    } finally {
        await browser.close();
    }
}

main().catch((e) => { console.error(e); process.exit(1); });

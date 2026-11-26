// Datos ficticios para las capturas del manual (tarea 4.6). SOLO para una base local de desarrollo.
//
//   1. En el backend: borrar el esquema, migrar y cargar solo los criterios (sin la semilla de empresas reales):
//        npx ts-node -r tsconfig-paths/register src/shared/infrastructure/database/scripts/reset-schema.ts
//        npm run migration:run && npm run seed:criteria
//        echo 'Demo-Manual-2026!' | npm run admin:create -- admin@demo.mbaapohara.test
//   2. Levantar la API con TRUST_PROXY_HOPS=1 (cada persona ficticia usa su propia IP en X-Forwarded-For, para no
//      chocar con el límite de 5 intentos por minuto): TRUST_PROXY_HOPS=1 node dist/main
//   3. node docs/manual/scripts/cargar-datos.mjs
//
// Todo pasa por la API, con los mismos flujos que una persona: proponer y aprobar empresas, publicar reseñas (que
// pasan por la moderación), decidir la cola, reportar y enviar solicitudes. Las empresas, las personas y los textos
// son inventados. Los resultados se repiten porque los números al azar salen de una semilla fija.

const API = process.env.API_URL ?? 'http://localhost:3000';
// En producción, DEMO_PASSWORD y DEMO_ADMIN se pasan por el entorno: la contraseña local está en este archivo público.
const PASSWORD = process.env.DEMO_PASSWORD ?? 'Demo-Manual-2026!';
const ADMIN = process.env.DEMO_ADMIN ?? 'admin@demo.mbaapohara.test';

// ---------- números al azar con semilla fija ----------
let seed = 20261126;
const rand = () => ((seed = (seed * 1664525 + 1013904223) % 2 ** 32) / 2 ** 32);
const pick = (list) => list[Math.floor(rand() * list.length)];

// ---------- HTTP ----------
let ipCounter = 10;
const nextIp = () => `10.0.${Math.floor(ipCounter / 250)}.${(ipCounter++ % 250) + 1}`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Detrás del proxy de Render, X-Forwarded-For no cambia la IP: con 429 se espera a que pase el minuto y se reintenta.
async function call(method, path, { token, body, ip, ok = [200, 201] } = {}) {
    for (let intento = 0; ; intento++) {
        const res = await send(method, path, { token, body, ip });
        if (res.status === 429 && intento < 70) { await sleep(20_000); continue; }
        const text = await res.text();
        const data = text ? JSON.parse(text) : null;
        if (!ok.includes(res.status)) throw new Error(`${method} ${path} → ${res.status}: ${text.slice(0, 300)}`);
        return data;
    }
}

function send(method, path, { token, body, ip }) {
    return fetch(API + path, {
        method,
        headers: {
            'Content-Type': 'application/json',
            'X-Forwarded-For': ip ?? nextIp(),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: body === undefined ? undefined : JSON.stringify(body),
    });
}

async function all(path, token) {
    const out = [];
    for (let page = 1; ; page++) {
        const sep = path.includes('?') ? '&' : '?';
        const res = await call('GET', `${path}${sep}page=${page}&pageSize=100`, { token });
        out.push(...res.data);
        if (out.length >= res.total) return out;
    }
}

async function login(email) {
    const ip = nextIp();
    const { accessToken } = await call('POST', '/auth/login', { body: { email, password: PASSWORD }, ip });
    return accessToken;
}

async function account(email) {
    const ip = nextIp();
    await call('POST', '/auth/register', { body: { email, password: PASSWORD, aceptaTerminos: true }, ip });
    return login(email);
}

// ---------- datos ficticios ----------
// [nombre, sección CIIU, perfil de cumplimiento 0 a 1, locales [nombre, ciudad, cantidad de reseñas], cargos]
const EMPRESAS = [
    ['Supermercados Tekoporã', 'G', 0.55, [['Casa central', 'Asunción', 4], ['Sucursal San Lorenzo', 'San Lorenzo', 3], ['Sucursal Luque', 'Luque', 2]], ['Cajero', 'Repositor', 'Supervisor de tienda']],
    ['Contact Center Ñe\'ẽ Porã', 'N', 0.3, [['Sede Fernando de la Mora', 'Fernando de la Mora', 7]], ['Operador de call center', 'Supervisor de tienda']],
    ['Kuarahy Software', 'J', 0.85, [['Oficina Asunción', 'Asunción', 6]], ['Desarrollador Junior', 'Desarrollador Semi-Senior', 'QA Engineer', 'Diseñador UX/UI']],
    ['Financiera Arandú Crédito', 'K', 0.8, [['Casa matriz', 'Asunción', 3], ['Agencia Coronel Oviedo', 'Coronel Oviedo', 2]], ['Oficial de créditos', 'Cajero', 'Auxiliar contable']],
    ['Sanatorio Jasy Porã', 'Q', 0.6, [['Sede Asunción', 'Asunción', 3], ['Sede Ciudad del Este', 'Ciudad del Este', 2]], ['Enfermero', 'Recepcionista', 'Médico de guardia']],
    ['Hotel Yvága Roga', 'I', 0.5, [['Costanera de Encarnación', 'Encarnación', 4]], ['Mucama', 'Recepcionista', 'Cocinero']],
    ['Constructora Itá Pytã', 'F', 0.25, [['Obrador Capiatá', 'Capiatá', 4]], ['Albañil', 'Operario', 'Chofer']],
    ['Restaurante Chipa Róga', 'I', 0.35, [['Local Coronel Oviedo', 'Coronel Oviedo', 3]], ['Mozo', 'Cocinero', 'Cajero']],
    ['Lácteos Kambuchi', 'C', 0.65, [['Planta Caaguazú', 'Caaguazú', 3]], ['Operario', 'Chofer', 'Auxiliar contable']],
    ['Colegio Arandu Rape', 'P', 0.7, [['Sede Villarrica', 'Villarrica', 3]], ['Docente', 'Recepcionista']],
    ['Transportes Tape Porã', 'H', 0.4, [['Terminal Ciudad del Este', 'Ciudad del Este', 3]], ['Chofer', 'Auxiliar contable']],
    ['Agroganadera Yvyrá Ñu', 'A', 0.45, [['Estancia Concepción', 'Concepción', 2]], ['Peón rural', 'Chofer']],
    ['Seguridad Mbarete', 'N', 0.35, [['Base Lambaré', 'Lambaré', 1]], ['Guardia de seguridad']],
    ['Estudio Contable Tesãi', 'M', 0.6, [['Oficina Pedro Juan Caballero', 'Pedro Juan Caballero', 0]], ['Auxiliar contable', 'Contador']],
];

const CARGOS_NUEVOS = ['Cajero', 'Repositor', 'Supervisor de tienda', 'Operador de call center', 'Oficial de créditos',
    'Auxiliar contable', 'Enfermero', 'Recepcionista', 'Médico de guardia', 'Mucama', 'Cocinero', 'Albañil', 'Operario',
    'Chofer', 'Mozo', 'Docente', 'Peón rural', 'Guardia de seguridad'];

// Frases por rubro y generales. «Lo bueno» y «A mejorar» combinan dos frases: así ningún texto se repite.
const BUENO = {
    G: ['El horario de cada turno se publica con una semana de anticipación.', 'Hay descuento para el personal en las compras del supermercado.'],
    N: ['La capacitación inicial dura dos semanas y es paga.', 'El equipo de trabajo es joven y se ayuda mucho entre compañeros.'],
    J: ['Se puede trabajar desde casa tres días por semana.', 'La empresa paga cursos y certificaciones a quien los pide.'],
    K: ['El salario se deposita siempre el último día hábil del mes.', 'Hay un plan claro para crecer dentro de la financiera.'],
    Q: ['Se aprende mucho trabajando junto a profesionales con experiencia.', 'Los equipos de protección se reponen cada vez que hace falta.'],
    I: ['Las propinas se reparten de forma pareja entre todo el personal.', 'La comida del turno corre por cuenta de la empresa.'],
    F: ['Cuando hay obra, el trabajo no falta en ningún momento del año.', 'Los compañeros de cuadrilla tienen mucha experiencia y enseñan.'],
    C: ['La planta es ordenada y las normas de higiene se respetan.', 'El transporte del personal sale desde el centro de la ciudad.'],
    P: ['El clima con los colegas docentes es de mucho compañerismo.', 'La dirección escucha las propuestas para mejorar las clases.'],
    H: ['Los vehículos tienen el mantenimiento al día y se sienten seguros.', 'Los viáticos se pagan antes de cada viaje largo.'],
    A: ['La estancia da alojamiento y comida al personal que vive lejos.', 'Se aprende el manejo de los animales con gente que sabe mucho.'],
    M: ['Se aprende mucho sobre impuestos y la normativa contable.', 'El horario es fijo y casi nunca se extiende.'],
};
const MEJORAR = {
    G: ['En las fechas de mucho movimiento no alcanza el personal en las cajas.', 'Los repositores cargan peso sin una faja ni otra protección.'],
    N: ['Las metas de llamadas cambian todos los meses sin avisar.', 'Las pausas para ir al baño se cuentan por minuto y se descuentan.'],
    J: ['Las reuniones se alargan y a veces se trabaja fuera del horario.', 'Falta definir mejor cómo se asciende de un nivel a otro.'],
    K: ['La presión por colocar créditos es muy alta a fin de mes.', 'El sistema informático es lento y genera trabajo extra.'],
    Q: ['Las guardias de fin de semana son largas y no siempre se compensan.', 'Falta personal de enfermería en los turnos de noche.'],
    I: ['En temporada alta se trabaja sin franco durante varias semanas.', 'La cocina no tiene una buena ventilación y hace mucho calor.'],
    F: ['No se entregan cascos ni botas a todos los trabajadores de la obra.', 'Muchos trabajan sin estar inscriptos en el IPS durante meses.'],
    C: ['Los turnos rotativos cambian con poco aviso previo.', 'Las horas extra se pagan sin el recargo que corresponde.'],
    P: ['Los salarios se atrasan algunos meses del año.', 'Las horas de planificación no se reconocen en el sueldo.'],
    H: ['Los viajes se programan con muy pocas horas de descanso entre uno y otro.', 'No hay un lugar adecuado para descansar en la terminal.'],
    A: ['La jornada empieza antes del amanecer y no tiene horario de salida.', 'El pago se hace en efectivo y sin recibo.'],
    M: ['En época de vencimientos se trabaja hasta tarde sin pago extra.', 'Falta equipo informático para todo el personal.'],
};
const BUENO_GENERAL = ['El trato de los encargados es respetuoso con todo el personal.',
    'Me pagaron el aguinaldo completo y en la fecha que corresponde.', 'La ubicación es cómoda y se llega fácil en colectivo.',
    'Los compañeros son solidarios cuando alguien necesita cambiar un turno.', 'Me dieron el contrato firmado desde el primer día.',
    'Se respetan las vacaciones y se pueden pedir con tiempo.', 'Hay estabilidad: la mayoría del personal tiene muchos años en la empresa.',
    'La inducción al entrar fue clara y ordenada.'];
const MEJORAR_GENERAL = ['Los recibos de sueldo no detallan bien los descuentos.',
    'Cuesta mucho conseguir permiso para un trámite o una consulta médica.', 'Los aumentos de salario no siguen al costo de vida.',
    'La comunicación entre las áreas es desordenada.', 'Faltaría un lugar digno para almorzar.',
    'Las decisiones importantes se avisan a último momento.', 'No hay un canal para presentar quejas sin miedo a represalias.',
    'Los uniformes se descuentan del sueldo.'];

const used = new Set();
function texto(especificas, generales) {
    for (;;) {
        const t = `${pick(especificas)} ${pick(generales)}`;
        if (!used.has(t)) { used.add(t); return t; }
    }
}

function respuestas(criterios, perfil) {
    const out = {};
    for (const codigo of criterios) {
        const r = rand();
        out[codigo] = r < 0.07 ? 'NO_SABE' : r < 0.07 + perfil * 0.85 ? 'SI' : r < 0.22 + perfil * 0.85 ? 'EN_PARTE' : 'NO';
    }
    return out;
}

const calificacion = (perfil) => Math.max(1, Math.min(5, Math.round(1 + perfil * 4 + (rand() - 0.5) * 1.6)));

// ---------- carga ----------
async function main() {
    const admin = await login(ADMIN);
    const sectores = Object.fromEntries((await all('/sectors')).map((s) => [s.codigoCiiu, s.id]));
    const ciudades = Object.fromEntries((await all('/cities')).map((c) => [c.nombre, c.id]));
    const contratos = (await all('/contract-types')).map((c) => c.id);
    const modalidades = Object.fromEntries((await all('/work-modes')).map((m) => [m.nombre, m.id]));
    const criterios = (await call('GET', '/criteria')).flatMap((c) => c.items.map((i) => i.codigo));

    // En una base que ya tiene alguno de estos cargos, el repetido responde 409 y se sigue.
    for (const descripcion of CARGOS_NUEVOS) await call('POST', '/jobs', { token: admin, body: { descripcion }, ok: [201, 409] });
    const cargos = Object.fromEntries((await all('/jobs')).map((j) => [j.descripcion, j.id]));
    console.log(`Cargos: ${Object.keys(cargos).length}; criterios: ${criterios.length}`);

    // Personas ficticias: 16 trabajadores. trabajador01 es la cuenta que se usa en las capturas.
    const trabajadores = [];
    for (let n = 1; n <= 16; n++) {
        const email = `trabajador${String(n).padStart(2, '0')}@demo.mbaapohara.test`;
        trabajadores.push({ email, token: await account(email), locales: new Set() });
    }

    // Empresas: las propone una persona y las aprueba el administrador (D10). Los demás locales, igual.
    const locales = [];
    for (const [nombre, ciiu, perfil, sedes, cargosEmpresa] of EMPRESAS) {
        const proponente = pick(trabajadores);
        const [primera, ...resto] = sedes;
        const empresa = await call('POST', '/companies', {
            token: proponente.token,
            body: { nombre, idRubro: sectores[ciiu], local: { nombre: primera[0], idCiudad: ciudades[primera[1]] } },
        });
        await call('PATCH', `/companies/${empresa.id}/approve`, { token: admin });
        const oficinas = await call('GET', `/companies/${empresa.id}/offices`);
        const lista = oficinas.data ?? oficinas;
        locales.push({ id: lista[0].id, ciiu, perfil, cargos: cargosEmpresa, cantidad: primera[2], empresa: nombre });
        for (const [nombreLocal, ciudad, cantidad] of resto) {
            const local = await call('POST', `/companies/${empresa.id}/offices`, {
                token: proponente.token, body: { nombre: nombreLocal, idCiudad: ciudades[ciudad] },
            });
            await call('PATCH', `/offices/${local.id}/approve`, { token: admin });
            locales.push({ id: local.id, ciiu, perfil, cargos: cargosEmpresa, cantidad, empresa: nombre });
        }
    }
    console.log(`Empresas aprobadas: ${EMPRESAS.length}; locales: ${locales.length}`);

    // Propuestas que quedan pendientes para la administración.
    const t = trabajadores;
    await call('POST', '/companies', {
        token: t[3].token,
        body: { nombre: 'Panadería Mbeju Róga', idRubro: sectores.I, local: { nombre: 'Local Capiatá centro', idCiudad: ciudades['Capiatá'] } },
    });
    const tekopora = (await all('/companies?q=Tekopor')).find((e) => e.nombre === 'Supermercados Tekoporã');
    await call('POST', `/companies/${tekopora.id}/offices`, {
        token: t[5].token, body: { nombre: 'Sucursal Capiatá', idCiudad: ciudades['Capiatá'] },
    });

    // Reseñas comunes: pasan por la moderación real. Se espera que se publiquen.
    let publicadas = 0;
    const enCola = [];
    const reseñas = [];
    const situacion = () => (rand() < 0.55 ? { situacion: 'ACTUAL' } : { situacion: 'ANTERIOR', ultimoAnio: 2019 + Math.floor(rand() * 7) });
    async function publicar(persona, local, extra = {}) {
        const remota = local.ciiu === 'J' ? pick(['Remota', 'Híbrida', 'Híbrida', 'Presencial']) : 'Presencial';
        const body = {
            idLocal: local.id,
            idCargo: cargos[pick(local.cargos)],
            ...situacion(),
            idTipoContrato: local.perfil < 0.4 && rand() < 0.4 ? 4 : pick(contratos.slice(0, 3)),
            idModalidad: modalidades[remota],
            calificacion: calificacion(local.perfil),
            loBueno: texto(BUENO[local.ciiu], BUENO_GENERAL),
            aMejorar: texto(MEJORAR[local.ciiu], MEJORAR_GENERAL),
            respuestas: respuestas(criterios, local.perfil),
            ...extra,
        };
        if (body.cargoPropuesto) delete body.idCargo;
        const res = await call('POST', '/reviews', { token: persona.token, body });
        persona.locales.add(local.id);
        reseñas.push({ id: res.id, estado: res.estado, persona, local });
        return res;
    }

    for (const local of locales) {
        const libres = trabajadores.slice(1).filter((p) => !p.locales.has(local.id));
        for (let k = 0; k < local.cantidad; k++) {
            const persona = libres.splice(Math.floor(rand() * libres.length), 1)[0];
            const res = await publicar(persona, local);
            if (res.estado === 'publicada') publicadas++;
            else enCola.push(res.id);
        }
    }
    console.log(`Reseñas comunes: ${reseñas.length}; publicadas por la moderación: ${publicadas}; a revisión: ${enCola.length}`);

    // Lo que no se publicó solo, lo publica el administrador desde la cola (son textos sin problemas).
    const cola0 = await all('/moderation/queue', admin);
    for (const item of cola0.filter((i) => enCola.includes(i.idResena))) {
        await call('PATCH', `/moderation/queue/${item.idVersion}/publish`, { token: admin });
    }

    // trabajador01: una publicada, una rechazada por datos de contacto y una que queda en revisión.
    const yo = trabajadores[0];
    const kuarahy = locales.find((l) => l.empresa === 'Kuarahy Software');
    const chipa = locales.find((l) => l.empresa === 'Restaurante Chipa Róga');
    const hotel = locales.find((l) => l.empresa === 'Hotel Yvága Roga');
    const r1 = await publicar(yo, kuarahy);
    if (r1.estado !== 'publicada') {
        const item = (await all('/moderation/queue', admin)).find((i) => i.idResena === r1.id);
        if (item) await call('PATCH', `/moderation/queue/${item.idVersion}/publish`, { token: admin });
    }
    const r2 = await publicar(yo, chipa, {
        aMejorar: 'Si querés saber más de cómo se trabaja ahí, escribime al 0981 555 123 y te cuento todo con detalle.',
    });
    const r3 = await publicar(yo, hotel, {
        aMejorar: 'Los encargados de turno son unos payasos que cambian los horarios sin avisar a nadie del personal.',
    });
    console.log(`trabajador01: ${r1.estado}, ${r2.estado}, ${r3.estado}`);

    // Dos más en la cola, para que el administrador tenga qué decidir; una se rechaza con motivo.
    // r3 y q2 llevan una palabra de la lista de insultos (siempre a revisión); q1 acusa a una persona con un
    // nombre inventado (ACU desde 0,15, a revisión). Una crítica a la empresa en general se publica.
    const sanatorio = locales.find((l) => l.empresa === 'Sanatorio Jasy Porã');
    const obra = locales.find((l) => l.empresa === 'Constructora Itá Pytã');
    const q1 = await publicar(t[6].locales.has(sanatorio.id) ? t[7] : t[6], sanatorio, {
        aMejorar: 'El jefe de enfermería, Ramón Ortega, cobra una parte del primer sueldo a los nuevos para dejarlos entrar.',
    });
    const q2 = await publicar(t[8].locales.has(obra.id) ? t[9] : t[8], obra, {
        cargoPropuesto: 'Encargado de obrador',
        aMejorar: 'Los capataces son unos brutos que gritan todo el día y nadie de la empresa los controla nunca.',
    });
    const cola = await all('/moderation/queue', admin);
    const aRechazar = cola.find((i) => i.idResena === q2.id);
    if (aRechazar) {
        await call('PATCH', `/moderation/queue/${aRechazar.idVersion}/reject`, {
            token: admin,
            body: { categoria: 'INS', motivo: 'El texto de «A mejorar» trae insultos. Contá qué pasó sin calificar a las personas.' },
        });
    }
    console.log(`En la cola: ${(await all('/moderation/queue', admin)).length}; q1 ${q1.estado}; q2 ${q2.estado}`);

    // Reportes: tres personas reportan una reseña publicada del contact center.
    const callCenter = reseñas.find((r) => r.local.empresa.startsWith('Contact Center') && r.estado !== 'rechazada');
    const reportantes = trabajadores.slice(10).filter((p) => p !== callCenter.persona).slice(0, 3);
    for (const [i, p] of reportantes.entries()) {
        await call('POST', `/reviews/${callCenter.id}/reports`, {
            token: p.token,
            body: i < 2 ? { categoria: 'TEMA' } : { categoria: 'OTRO', comentario: 'No parece una experiencia propia, repite lo que se dice por ahí.' },
        });
    }
    const otro = reseñas.find((r) => r.local.empresa === 'Supermercados Tekoporã' && r.persona !== t[12]);
    await call('POST', `/reviews/${otro.id}/reports`, { token: t[12].token, body: { categoria: 'INS' } });

    // Solicitudes de empresas por el formulario público (datos de contacto ficticios).
    await call('POST', '/company-requests', {
        body: {
            tipo: 'revision_resena', idResena: callCenter.id, nombre: 'Área de Personas', correo: 'personas@ejemplo.test',
            mensaje: 'Pedimos revisar esta reseña: las metas de llamadas se comunican por escrito al inicio de cada mes.',
            aceptaPrivacidad: true,
        },
    });
    await call('POST', '/company-requests', {
        body: {
            tipo: 'correccion_datos', idEmpresa: tekopora.id, nombre: 'Administración', correo: 'administracion@ejemplo.test',
            mensaje: 'La sucursal de Luque se mudó a la avenida principal; por favor actualicen el nombre del local.',
            aceptaPrivacidad: true,
        },
    });

    const total = await call('GET', '/reviews?pageSize=1');
    console.log(`Listo. Reseñas públicas: ${total.total}. Cuentas: ${ADMIN} y trabajador01 a 16 @demo.mbaapohara.test`);
}

main().catch((e) => { console.error(e.message); process.exit(1); });

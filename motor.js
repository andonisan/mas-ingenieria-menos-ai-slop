// El motor de los decks de deck/<nombre>/: pasos, teclado, notas, demos con su plan B y el mando.
// Es el mismo código que lleva dentro deck/index.html. Cada deck pone sus slides, su CSS y su
// escena; el motor solo decide qué slide y qué paso se ven, y avisa con el evento «paso».
//
// Contrato con el deck:
// - <div id="escena"> de 1920×1080 con las <section class="s" data-ov="…"> dentro, y <aside id="notas">.
// - El bloque GUION (CHAPTERS y STEPS) en un <script> anterior: lo escribe scripts/sync-deck.mjs.
// - La slide visible lleva la clase «on» y data-at con su paso; lo ya revelado, la clase «visto».
// - <body> lleva data-ov y data-ch del paso actual. Tras cada cambio se lanza el evento «paso».
// - Sin barra de progreso: quien mira no sabe cuánto queda. Si el deck tiene [data-hud="slide"] y
//   [data-hud="tiempo"], el motor escribe ahí el número de la slide actual y los minutos transcurridos.
//   El reloj arranca al salir de la portada; la tecla 0 lo pone a cero.
// - Un .marco con data-src es una demo: iframe si responde, su .planb si no. Igual que en el base.
// - El tema va en <html data-tema="claro|oscuro">; la tecla T lo cambia y se lo pasa a las demos.
// - Un .marco con data-foco-pasos recorre sus botones data-foco con las flechas antes de pasar de paso,
//   como los clics de una slide: avanzar enciende el siguiente tramo; volver, el anterior.
// - El tema: la tecla T o el botón [data-cambia-tema].
// - La paleta, si el deck carga paletas.js: la tecla P (o el botón [data-cambia-paleta]) la cambia, se recuerda,
//   va en ?paleta= y se pasa a las demos como el tema: a la terminal, con sus colores de xterm.

// Dónde viven las demos. La terminal la pone Aspire en <meta name="terminal">; todas se cambian en la
// URL: ?terminal=…&app=…&trazas=…  Con ?grabado, la terminal no se usa: los botones reproducen sus
// grabaciones (reproductor.js), como si no respondiera.
//
// El modo online (<meta name="modo" content="online">, lo pone scripts/publica.mjs en la página
// publicada): no hay terminal ni ejemplo arrancado. Los botones reproducen sus grabaciones, el front
// del ejemplo es su captura y el deck no pregunta nunca a localhost ni a 127.0.0.1.
const q = new URLSearchParams(location.search);
const ONLINE = document.querySelector('meta[name="modo"]')?.content === 'online';
const GRABADO = ONLINE || q.has('grabado');
// Lo que solo existe en la máquina de quien da la charla. publica.mjs quita lo que hay entre las marcas.
const LOCAL = {};
const DEMO = ONLINE ? { terminal: '', app: '', trazas: '' } : {
  // Sin Vite delante (el review sirve el deck tal cual), el meta trae «%VITE_TERMINAL%» sin cambiar: no
  // es una URL, y pedirla sería una ruta mal formada. Entonces no hay terminal y sale el plan B.
  terminal: q.get('terminal') ?? [document.querySelector('meta[name="terminal"]')?.content].find((u) => /^https?:/.test(u)) ?? '',
  app: q.get('app') ?? LOCAL.app ?? '',
  trazas: q.get('trazas') ?? LOCAL.trazas ?? '',
};

const escena = document.getElementById('escena');
const baranda = document.getElementById('baranda'); // opcional: cada deck pinta su progreso como quiera
const notas = document.getElementById('notas');
const slides = new Map([...document.querySelectorAll('.s')].map((s) => [s.dataset.ov, s]));

// Sin guion sincronizado, los pasos salen del propio diseño.
const pasos = STEPS.length ? STEPS : [...slides].flatMap(([ov, s]) => {
  const max = Math.max(0, ...[...s.querySelectorAll('[data-at]')].map((e) => +e.dataset.at));
  return Array.from({ length: max + 1 }, (_, at) => ({ ov, at, t: ov, n: '', ch: -1 }));
});

const fin = Math.max(1, pasos.reduce((u, p, i) => (p.ch >= 0 ? i : u), 0));
if (baranda) CHAPTERS.forEach((c, i) => {
  const primero = pasos.findIndex((p) => p.ch === i);
  if (primero < 0 || !c.min) return;
  const poste = document.createElement('div');
  poste.className = 'poste';
  poste.dataset.ch = i;
  poste.style.left = (primero / fin) * 100 + '%';
  poste.innerHTML = '<span>' + (c.short || c.long) + '</span>';
  baranda.appendChild(poste);
});

// El contador: número de slide (no de paso, y sin total) y minutos desde que se salió de la portada.
const hudSlide = document.querySelector('[data-hud="slide"]');
const hudTiempo = document.querySelector('[data-hud="tiempo"]');
const numeroDe = new Map([...new Set(pasos.map((p) => p.ov))].map((ov, i) => [ov, i + 1]));
let inicio = 0;
function reloj() {
  if (!hudTiempo) return;
  const seg = inicio ? Math.floor((Date.now() - inicio) / 1000) : 0;
  // Solo minutos: los segundos distraen a quien habla y no le dicen nada.
  hudTiempo.textContent = Math.floor(seg / 60) + ' min';
}
setInterval(reloj, 1000);

// La demo a una tecla (D, o el botón del contador): la terminal del ejemplo y su front, encima de
// la slide en la que se esté. Al pasar de slide se cierra.
const demo = document.getElementById('demo');
function alternarDemo(abrir = !demo?.classList.contains('on')) {
  if (!demo) return;
  demo.classList.toggle('on', abrir);
  if (abrir) for (const m of demo.querySelectorAll('.marco')) montar(m);
  else focus();
}

let actual = 0;
function ir(n) {
  demo?.classList.remove('on');
  actual = Math.max(0, Math.min(pasos.length - 1, n));
  const paso = pasos[actual];
  for (const [ov, s] of slides) s.classList.toggle('on', ov === paso.ov);
  const s = slides.get(paso.ov);
  for (const e of s.querySelectorAll('[data-at]')) e.classList.toggle('visto', +e.dataset.at <= paso.at);
  s.dataset.at = paso.at;
  if (actual > 0 && !inicio) inicio = Date.now();
  if (hudSlide) hudSlide.textContent = String(numeroDe.get(paso.ov)).padStart(2, '0');
  reloj();
  document.body.dataset.ov = paso.ov;
  document.body.dataset.ch = paso.ch;
  if (baranda) {
    baranda.classList.toggle('oscura', s.classList.contains('oscura'));
    baranda.classList.toggle('fuera', !!paso.hide || paso.ch < 0);
    baranda.querySelector('.hecho').style.width = Math.min(100, (actual / fin) * 100) + '%';
    for (const p of baranda.querySelectorAll('.poste')) p.classList.toggle('actual', +p.dataset.ch === paso.ch);
  }
  for (const m of s.querySelectorAll('.marco')) montar(m);
  for (const m of document.querySelectorAll('.marco[data-foco-pasos]')) recorrido(m, -1, false);
  for (const m of document.querySelectorAll('.marco.max')) if (!s.contains(m)) m.classList.remove('max');
  notas.innerHTML = '<h4>' + (actual + 1) + ' / ' + pasos.length + ' · ' + paso.t + '</h4>' + (paso.n || '');
  history.replaceState(null, '', '#s' + (actual + 1));
  // Cada deck mueve su escena con este aviso.
  dispatchEvent(new CustomEvent('paso'));
}
// El foco por pasos: el marco a la vista que lo pide, y en qué botón va (-1: el foco con el que se abrió).
function marcoConPasos() {
  const s = slides.get(pasos[actual].ov);
  return [...s.querySelectorAll('.marco[data-foco-pasos]')].filter((m) => !m.dataset.at || +m.dataset.at <= pasos[actual].at).pop();
}
function recorrido(m, n, mover = true) {
  const botones = [...m.querySelectorAll('button[data-foco]')].filter((b) => b.dataset.foco !== '');
  m.dataset.focoN = n;
  botones.forEach((b, i) => b.classList.toggle('activo', i === n));
  if (!mover) return;
  const inicial = new URL(m.dataset.src, location.href).searchParams.get('l') ?? '';
  m.querySelector('iframe')?.contentWindow.postMessage({ t: 'foco', l: n < 0 ? inicial : botones[n].dataset.foco }, location.origin);
}
// Avanza (1) o vuelve (-1) un tramo del foco; false si no hay tramo al que ir y toca cambiar de paso.
function pasoDeFoco(dir) {
  const m = marcoConPasos();
  if (!m?.querySelector('iframe')) return false;
  const total = m.querySelectorAll('button[data-foco]:not([data-foco=""])').length;
  const n = +(m.dataset.focoN ?? -1) + dir;
  if (n < -1 || n >= total) return false;
  recorrido(m, n);
  return true;
}
function avanzar(dir) {
  if (!pasoDeFoco(dir)) ir(actual + dir);
}
// Un marco carga su iframe la primera vez que su slide sale, y solo si lo de detrás responde.
// Si no responde se queda con su plan B, y lo vuelve a intentar cada vez que se entra en la slide.
async function montar(m) {
  if (m.querySelector('iframe') || m.dataset.probando) return;
  const src = m.dataset.src.replace(/\{(\w+)\}/g, (_, k) => DEMO[k]);
  const estado = m.querySelector('.estado');
  m.dataset.probando = 1;
  let vivo = false;
  try {
    const terminal = m.dataset.src.startsWith('{terminal}');
    if (terminal && (GRABADO || !DEMO.terminal)) throw new Error('sin terminal');
    // Online, lo que vive en la máquina de quien habla ({app}, {trazas}) ni se pregunta: su plan B.
    if (ONLINE && /^\{\w+\}/.test(m.dataset.src)) throw new Error('online');
    const r = await fetch(terminal ? DEMO.terminal + '/salud' : src, { mode: terminal ? 'cors' : 'no-cors', signal: AbortSignal.timeout(1500) });
    vivo = terminal ? r.ok : true;
  } catch { /* no responde */ }
  delete m.dataset.probando;
  m.classList.toggle('caido', !vivo);
  if (estado) estado.textContent = vivo ? '' : ONLINE ? 'grabado' : 'plan B · ' + (URL.canParse(src) ? new URL(src).host + ' no responde' : 'sin terminal');
  if (!vivo) return;
  const f = document.createElement('iframe');
  // La demo se pinta con el tema del deck; si cambia después, se le avisa (cambiarTema).
  const conTema = new URL(src, location.href);
  conTema.searchParams.set('tema', document.documentElement.dataset.tema);
  f.src = conTema;
  f.title = m.classList.contains('app') ? 'Aplicación' : 'Terminal';
  m.insertBefore(f, m.firstChild);
  f.addEventListener('load', () => avisarPaleta(f));
}
addEventListener('click', (e) => {
  if (e.target.closest('[data-demo]')) { alternarDemo(); return; }
  if (e.target.closest('[data-cambia-paleta]')) { cambiarPaleta(); return; }
  if (e.target.closest('[data-cambia-tema]')) { cambiarTema(); return; }
  const boton = e.target.closest('.marco button');
  if (!boton) return;
  const m = boton.closest('.marco');
  if (boton.dataset.max !== undefined) { m.classList.toggle('max'); return; }
  const f = m.querySelector('iframe');
  // Un botón data-foco mueve el foco del visor de ficheros: qué líneas, o qué sección, se leen.
  if (boton.dataset.foco !== undefined) {
    if (m.dataset.focoPasos !== undefined) recorrido(m, [...m.querySelectorAll('button[data-foco]')].filter((b) => b.dataset.foco !== '').indexOf(boton), false);
    f?.contentWindow.postMessage({ t: 'foco', l: boton.dataset.foco }, location.origin); return;
  }
  if (f && boton.dataset.orden) { f.contentWindow.postMessage({ t: 'orden', texto: boton.dataset.orden }, DEMO.terminal); f.focus(); }
  else if (boton.dataset.orden && m.classList.contains('caido')) reproducir(m, boton.dataset.orden);
});
// La terminal devuelve AvPág y RePág para que el mando siga pasando slides con el foco dentro.
// Con la demo abierta, el mando la cierra y se queda en la slide en la que estaba.
addEventListener('message', (e) => { if (e.origin === DEMO.terminal && e.data?.t === 'deck') { if (demo?.classList.contains('on')) alternarDemo(false); else avanzar(e.data.ir); focus(); } });

// La tecla M agranda a toda la slide lo que se está enseñando: la terminal si la hay a la vista, y
// si no, el marco que haya. Si ya hay uno agrandado, lo devuelve a su sitio. Vale también en la demo
// de la tecla D.
function agrandar() {
  const ya = document.querySelector('.marco.max');
  if (ya) { ya.classList.remove('max'); return; }
  const donde = demo?.classList.contains('on') ? demo : document.querySelector('.s.on');
  const aLaVista = [...(donde?.querySelectorAll('.marco') ?? [])].filter((m) => +getComputedStyle(m).opacity > 0.5);
  // Un marco a todo el ancho que sale encima de otros (ni .izq ni .der) es lo que se está mirando.
  const encima = aLaVista.length > 1 && !aLaVista.at(-1).matches('.izq, .der') ? aLaVista.at(-1) : null;
  (encima ?? aLaVista.findLast((m) => !m.classList.contains('app')) ?? aLaVista.at(-1))?.classList.add('max');
}
// Un marco de terminal lleva en su barra de título la shell y el directorio en el que está abierta
// (los de SITIOS, en terminal/server.js).
const DIRECTORIOS = { ejemplo: 'ejemplo/bootstrap', charla: '.demos/charla', descuento: 'demo/descuento', limites: '.demos/limites' };
for (const m of document.querySelectorAll('.marco[data-src^="{terminal}"]')) {
  const en = new URLSearchParams(m.dataset.src.split('?')[1] ?? '').get('en');
  m.classList.add('term');
  m.dataset.titulo = 'bash — ' + (DIRECTORIOS[en] ?? en);
}
// Todo marco con botones lleva el de agrandar, para hacerlo también con el ratón.
for (const o of document.querySelectorAll('.marco .ordenes')) {
  if (o.querySelector('[data-max]')) continue;
  const b = Object.assign(document.createElement('button'), { className: 'gris', textContent: '⤢', title: 'Agrandar (M)' });
  b.dataset.max = '';
  if (!o.querySelector('.estado, .senal')) b.style.marginLeft = 'auto';
  o.append(b);
}

function encajar() {
  const k = Math.min(innerWidth / 1920, innerHeight / 1080);
  escena.style.transform = 'scale(' + k + ') translate(-50%,-50%)';
}
// El botón [data-cambia-tema] dice el tema que hay, como el de la paleta dice la suya.
function rotularTema() {
  for (const b of document.querySelectorAll('[data-cambia-tema]')) b.textContent = 'tema ' + (document.documentElement.dataset.tema === 'claro' ? 'claro' : 'oscuro');
}
rotularTema();
// T: claro u oscuro. Se recuerda en este navegador, y las demos abiertas lo cambian sin recargar.
function cambiarTema() {
  const tema = document.documentElement.dataset.tema === 'claro' ? 'oscuro' : 'claro';
  document.documentElement.dataset.tema = tema;
  rotularTema();
  try { localStorage.setItem('tema', tema); } catch { /* sin almacenamiento: dura hasta recargar */ }
  for (const f of document.querySelectorAll('.marco iframe')) f.contentWindow?.postMessage({ t: 'tema', tema }, '*');
  dispatchEvent(new CustomEvent('tema'));
  // cada paleta tiene su claro y su oscuro
  if (hayPaletas) aplicarPaletaCSS(paleta);
}
// P: la paleta (paletas.js). Se recuerda en este navegador, como el tema, y las demos la cambian sin recargar.
const hayPaletas = typeof PALETAS_ORDEN !== 'undefined';
let paleta = hayPaletas ? paletaElegida() : 'a';
function avisarPaleta(f) {
  if (hayPaletas) f.contentWindow?.postMessage({ t: 'paleta', paleta, terminal: paletaTerminal(paleta) }, '*');
}
function aplicarPaleta(id) {
  if (!hayPaletas) return;
  paleta = id;
  aplicarPaletaCSS(paleta);
  for (const b of document.querySelectorAll('[data-cambia-paleta]')) b.textContent = 'paleta ' + paleta.toUpperCase();
  for (const f of document.querySelectorAll('.marco iframe')) avisarPaleta(f);
  dispatchEvent(new CustomEvent('paleta'));
}
function cambiarPaleta() {
  if (!hayPaletas) return;
  const id = PALETAS_ORDEN[(PALETAS_ORDEN.indexOf(paleta) + 1) % PALETAS_ORDEN.length];
  try { localStorage.setItem(clavePaleta(), id); } catch { /* sin almacenamiento: dura hasta recargar */ }
  aplicarPaleta(id);
}
aplicarPaleta(paleta);
addEventListener('resize', encajar);
addEventListener('keydown', (e) => {
  if (demo?.classList.contains('on') && ['ArrowRight', ' ', 'PageDown', 'Enter', 'ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); alternarDemo(false); return; }
  if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(e.key)) { e.preventDefault(); avanzar(1); }
  else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); avanzar(-1); }
  else if (e.key === '0') { inicio = 0; reloj(); }
  else if (e.key === 'Home') ir(0);
  else if (e.key === 'End') ir(pasos.length - 1);
  else if (e.key === 'n' || e.key === 'N') notas.classList.toggle('on');
  else if (e.key === 'm' || e.key === 'M') agrandar();
  else if (e.key === 'd' || e.key === 'D') alternarDemo();
  else if (e.key === 'Escape') { if (demo?.classList.contains('on')) alternarDemo(false); else document.querySelector('.marco.max')?.classList.remove('max'); }
  else if (e.key === 't' || e.key === 'T') cambiarTema();
  else if (e.key === 'p' || e.key === 'P') cambiarPaleta();
  else if (e.key === 'f' || e.key === 'F') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
});
addEventListener('click', (e) => { if (!notas.contains(e.target) && !e.target.closest('.marco, button, a, [data-sin-clic]')) avanzar(e.clientX < innerWidth / 4 ? -1 : 1); });
addEventListener('hashchange', () => { const m = location.hash.match(/^#s(\d+)$/); if (m && +m[1] - 1 !== actual) ir(+m[1] - 1); });
encajar();
ir((+(location.hash.match(/^#s(\d+)$/) || [])[1] || 1) - 1);

// Una demo enseña la casilla del tablero que alimenta: un [data-senal] con el id de la señal. Se lee
// de salud.json, lo mismo que pinta salud.html; sin fichero, o sin esa señal, no enseña nada.
const SALUD = new URL('salud.json', document.querySelector('script[src*="motor.js"]').src);
setInterval(async () => {
  const pildoras = document.querySelectorAll('.s.on [data-senal]');
  if (!pildoras.length) return;
  let senales;
  try { senales = (await (await fetch(SALUD, { cache: 'no-store' })).json()).senales; } catch { return; }
  for (const p of pildoras) {
    const s = senales.find((x) => x.id === p.dataset.senal);
    if (!s) continue; // mientras pnpm health mide, las señales llegan de una en una
    for (const e of ['ok', 'mejora', 'rompe']) p.classList.toggle(e, e === s.estado);
    p.textContent = `${s.step} · ${s.nombre}: ${s.valor ?? '—'}${s.unidad ?? ''}${s.motivo && p.closest('.ordenes') ? ' · ' + s.motivo : ''}`; // fuera de la barra no cabe el motivo: lo dice el color
  }
}, 1000);

// El plan B de las demos de terminal: reproduce en el marco la grabación de una orden, tal como salió
// la última vez que se ensayó (deck/grabaciones/<sitio>/<orden>.<n>.cast, la escribe
// terminal/server.js). La n es la vez que se pulsa ese botón: la segunda vez suena la segunda
// grabación, como en el ensayo. Si no hay tantas, la primera.
// La salida es la misma, byte a byte, con sus tiempos; las pausas de más de un segundo se acortan, y
// de un spinner solo se ven los dos primeros segundos: el resto de la espera pasa de golpe.
//
//   reproducir(marco, 'pnpm test')   ?velocidad=4 en la URL del deck la acelera
//
// xterm.js se carga la primera vez que hace falta, desde deck/node_modules; en la página publicada,
// desde la copia que deja scripts/publica.mjs en vendor/ (cambia lo que hay entre las marcas).
const XTERM = 'vendor/xterm/';

// La misma cuenta que terminal/server.js para nombrar el fichero de una orden.
const nombreGrabacion = (orden) => orden.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
const VELOCIDAD = +(new URLSearchParams(location.search).get('velocidad') ?? 1);

// Los mismos colores que terminal/index.html: la grabación se ve como la terminal de verdad, oscura
// con el deck en claro y en oscuro.
const TEMA_TERMINAL = { background: '#070b16', foreground: '#e6edf3', cursor: '#F2B705', cursorAccent: '#070b16', selectionBackground: '#264f78', black: '#484f58', white: '#b1bac4', yellow: '#f4b359', red: '#dd5847', green: '#64f7b3', blue: '#6CA8FF', magenta: '#B79CFF', cyan: '#6FD3E0', brightBlack: '#8FA3B3', brightWhite: '#ffffff' };
// Con paletas.js y una paleta elegida (motor.js), los colores son los suyos.
const temaTerminal = () => (typeof paletaTerminal === 'function' && typeof paleta === 'string' ? paletaTerminal(paleta) : TEMA_TERMINAL);
addEventListener('paleta', () => {
  for (const c of document.querySelectorAll('.grabacion')) { c.term.options.theme = temaTerminal(); c.style.background = temaTerminal().background; }
});

let xterm;
function cargarXterm() {
  xterm ??= new Promise((ok, ko) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = XTERM + 'xterm/css/xterm.css';
    const js = document.createElement('script');
    js.src = XTERM + 'xterm/lib/xterm.js';
    js.onerror = ko;
    // El fit, como en la terminal de verdad: el mismo marco da las mismas columnas que al grabar.
    js.onload = () => {
      const fit = document.createElement('script');
      fit.src = XTERM + 'addon-fit/lib/addon-fit.js';
      fit.onload = ok;
      fit.onerror = ko;
      document.head.append(fit);
    };
    const estilo = document.createElement('style');
    estilo.textContent = '.marco .grabacion{flex:1;min-height:0;display:none;padding:14px 18px;overflow:hidden}'
      + '.marco.reproduciendo .grabacion{display:block}.marco.reproduciendo .planb{display:none}';
    document.head.append(css, estilo, js);
  });
  return xterm;
}

const veces = new Map(); // sitio y orden → cuántas veces se ha pulsado
const esperar = (s) => new Promise((ok) => setTimeout(ok, (Math.min(s, 1) * 1000) / VELOCIDAD));

// Devuelve false si no hay grabación de esa orden: el marco se queda con su plan B de siempre.
async function reproducir(m, ordenDelBoton) {
  // «clear && orden»: la terminal limpia la pantalla y teclea solo la orden (terminal/index.html), así
  // que la grabación es la de la orden.
  const limpia = ordenDelBoton.startsWith('clear && ');
  const orden = limpia ? ordenDelBoton.slice(9) : ordenDelBoton;
  const src = new URL(m.dataset.src.replace(/\{\w+\}/g, 'http://x'));
  const base = `grabaciones/${src.searchParams.get('en')}/${nombreGrabacion(orden)}`;
  const vez = (veces.get(base) ?? 0) + 1;
  veces.set(base, vez);
  const traer = (n) => fetch(`${base}.${n}.cast`, { cache: 'no-store' }).then((r) => (r.ok ? r : null), () => null);
  const r = (await traer(vez)) ?? (await traer(1));
  if (!r) return false;
  const [cabecera, ...salida] = (await r.text()).trim().split('\n').map((l) => JSON.parse(l));
  await cargarXterm();

  let caja = m.querySelector('.grabacion');
  if (!caja) {
    caja = document.createElement('div');
    caja.className = 'grabacion';
    m.insertBefore(caja, m.firstChild);
    caja.term = new Terminal({
      fontFamily: 'Mono, monospace', fontSize: +(src.searchParams.get('letra') ?? 22), lineHeight: 1.25,
      disableStdin: true,
      theme: temaTerminal(),
    });
    caja.style.background = temaTerminal().background;
    caja.fit = new FitAddon.FitAddon();
    caja.term.loadAddon(caja.fit);
    caja.term.open(caja);
  }
  m.classList.add('reproduciendo');
  // Las filas, las que quepan en el marco; las columnas, las de la grabación, para que corte igual.
  await document.fonts.ready;
  caja.term.resize(cabecera.width, caja.fit.proposeDimensions()?.rows ?? cabecera.height);
  const estado = m.querySelector('.estado');
  if (estado) estado.textContent = 'plan B · grabado el ' + new Date(cabecera.timestamp * 1000).toLocaleDateString('es');

  // Una orden nueva corta la que se esté reproduciendo.
  const turno = (caja.turno = (caja.turno ?? 0) + 1);
  const term = caja.term;
  if (limpia) term.reset();
  let antes = 0;
  // Un spinner son fotogramas seguidos con un carácter braille: cuándo empezó y cuándo salió el último.
  let empezo = 0;
  let giro = -9;
  for (const [t, , datos] of salida) {
    if (/[\u2800-\u28ff]/.test(datos)) { if (t - giro > 0.5) empezo = t; giro = t; }
    if (t - giro > 0.5 || t - empezo < 2) await esperar(t - antes);
    if (caja.turno !== turno) return true;
    term.write(datos);
    antes = t;
  }
  return true;
}

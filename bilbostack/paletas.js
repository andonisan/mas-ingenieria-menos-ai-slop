// Las paletas del deck: una sola fuente para el deck (tecla P), el visor de ficheros, el tablero de
// salud, la terminal y la página de muestra (paletas.html). Cada una tiene oscuro y claro; los grupos y
// el estado en OKLCH, la base en hex. «a» es la de deck/viaje.css: elegirla quita lo que se haya puesto
// encima. «hoy» es la que había antes, solo para comparar en paletas.html.
const PALETAS = {
  hoy: { nombre: 'Hoy', por: 'La del deck ahora. Verde y ámbar hacen dos trabajos: estado y grupo. La terminal es de otro negro que las slides.',
    oscuro: { fondo: '#060913', caja: '#0d1220', tenue: '#283049', tinta: '#f4f6fb', gris: '#97a0b8',
      root: '#9b7bff', shared: '#f5c542', modules: '#3d8bff', frontend: '#3ddc97', ok: '#3ddc97', ko: '#ff4d5e', av: '#f5c542',
      term: '#0d1117', 'term-barra': '#1c2128', 'term-borde': '#30363d', 'term-tinta': '#e6edf3', 'term-gris': '#9198a1', 'term-prompt': '#6fd3e0' },
    claro: { fondo: '#f2f4f9', caja: '#ffffff', tenue: '#cdd4e2', tinta: '#121726', gris: '#525c72',
      root: '#6a43dd', shared: '#a36500', modules: '#1f5fe0', frontend: '#08804f', ok: '#08804f', ko: '#cc2236', av: '#a36500',
      term: '#0d1117', 'term-barra': '#1c2128', 'term-borde': '#30363d', 'term-tinta': '#e6edf3', 'term-gris': '#9198a1', 'term-prompt': '#6fd3e0' } },
  a: { nombre: 'A · Ajuste', por: 'La misma base marino. El estado solo para checks; los grupos, en tonos y luminosidades que se distinguen también con protanopia, deuteranopia y tritanopia (tecla D).',
    oscuro: { fondo: '#060913', caja: '#0d1220', tenue: '#283049', tinta: '#f4f6fb', gris: '#97a0b8',
      root: 'oklch(.78 .13 303)', shared: 'oklch(.84 .14 186)', modules: 'oklch(.65 .14 268)', frontend: 'oklch(.70 .18 355)',
      ok: 'oklch(.88 .16 160)', ko: 'oklch(.63 .17 30)', av: 'oklch(.81 .13 73)',
      term: '#070b16', 'term-barra': '#0f1628', 'term-borde': '#283049', 'term-tinta': '#e9edf6', 'term-gris': '#97a0b8', 'term-prompt': 'oklch(.84 .14 186)' },
    claro: { fondo: '#f2f4f9', caja: '#ffffff', tenue: '#cdd4e2', tinta: '#121726', gris: '#4f596e',
      root: 'oklch(.50 .20 303)', shared: 'oklch(.45 .07 186)', modules: 'oklch(.33 .16 268)', frontend: 'oklch(.33 .13 355)',
      ok: 'oklch(.53 .11 160)', ko: 'oklch(.42 .17 30)', av: 'oklch(.52 .11 73)',
      term: '#070b16', 'term-barra': '#0f1628', 'term-borde': '#283049', 'term-tinta': '#e9edf6', 'term-gris': '#97a0b8', 'term-prompt': 'oklch(.84 .14 186)' } },
  c: { nombre: 'C · Editor', por: 'Grafito neutro, el mismo fondo que la terminal: las slides y la terminal son una sola superficie. Acentos más suaves, como el color de un editor.',
    oscuro: { fondo: '#111318', caja: '#181b22', tenue: '#2c313b', tinta: '#e9ecf1', gris: '#8f97a4',
      root: 'oklch(.78 .11 300)', shared: 'oklch(.78 .09 205)', modules: 'oklch(.78 .11 255)', frontend: 'oklch(.78 .12 350)',
      ok: 'oklch(.80 .14 150)', ko: 'oklch(.70 .17 25)', av: 'oklch(.84 .12 85)',
      term: '#111318', 'term-barra': '#181b22', 'term-borde': '#2c313b', 'term-tinta': '#e9ecf1', 'term-gris': '#8f97a4', 'term-prompt': 'oklch(.78 .09 205)' },
    claro: { fondo: '#f4f5f7', caja: '#ffffff', tenue: '#d5d9e0', tinta: '#15181e', gris: '#535a66',
      root: 'oklch(.48 .16 300)', shared: 'oklch(.48 .09 210)', modules: 'oklch(.48 .16 258)', frontend: 'oklch(.50 .17 352)',
      ok: 'oklch(.50 .13 150)', ko: 'oklch(.50 .18 25)', av: 'oklch(.55 .11 70)',
      term: '#15181e', 'term-barra': '#1d2129', 'term-borde': '#2c313b', 'term-tinta': '#e9ecf1', 'term-gris': '#8f97a4', 'term-prompt': 'oklch(.78 .09 205)' } },
  d: { nombre: 'D · Cianotipia', por: 'El azul de Prusia de los planos de ingeniería, con tinta de papel. Los grupos son lápices sobre el plano: amarillo, coral, celeste y blanco papel.',
    oscuro: { fondo: '#0b2340', caja: '#10305a', tenue: '#24497a', tinta: '#f3efe4', gris: '#a9b9cf',
      root: 'oklch(.89 .14 95)', shared: 'oklch(.78 .13 32)', modules: 'oklch(.85 .09 228)', frontend: 'oklch(.95 .02 85)',
      ok: 'oklch(.87 .15 150)', ko: 'oklch(.76 .16 28)', av: 'oklch(.89 .14 90)',
      term: '#081a31', 'term-barra': '#0f2a4b', 'term-borde': '#24497a', 'term-tinta': '#eef2f8', 'term-gris': '#a9b9cf', 'term-prompt': 'oklch(.86 .08 230)' },
    claro: { fondo: '#eef3f9', caja: '#ffffff', tenue: '#c9d6e8', tinta: '#0b2340', gris: '#45607f',
      root: 'oklch(.53 .11 85)', shared: 'oklch(.52 .15 30)', modules: 'oklch(.48 .13 240)', frontend: 'oklch(.33 .06 255)',
      ok: 'oklch(.50 .13 150)', ko: 'oklch(.50 .19 28)', av: 'oklch(.53 .12 70)',
      term: '#0b2340', 'term-barra': '#10305a', 'term-borde': '#24497a', 'term-tinta': '#eef2f8', 'term-gris': '#a9b9cf', 'term-prompt': 'oklch(.86 .08 230)' } },
  e: { nombre: 'E · Ciruela', por: 'Un ciruela muy oscuro, y los grupos de un atardecer: melocotón, rosa, lila y oro viejo. La más cálida.',
    oscuro: { fondo: '#1a1022', caja: '#24172e', tenue: '#3d2a4b', tinta: '#f7eef6', gris: '#b9a6bf',
      root: 'oklch(.84 .10 55)', shared: 'oklch(.76 .16 355)', modules: 'oklch(.78 .12 305)', frontend: 'oklch(.85 .12 85)',
      ok: 'oklch(.84 .17 145)', ko: 'oklch(.71 .19 22)', av: 'oklch(.87 .15 85)',
      term: '#140c1a', 'term-barra': '#24172e', 'term-borde': '#3d2a4b', 'term-tinta': '#f7eef6', 'term-gris': '#b9a6bf', 'term-prompt': 'oklch(.81 .13 195)' },
    claro: { fondo: '#f7f1f6', caja: '#ffffff', tenue: '#e3d3e1', tinta: '#1a1022', gris: '#66546d',
      root: 'oklch(.53 .12 50)', shared: 'oklch(.50 .18 355)', modules: 'oklch(.48 .16 305)', frontend: 'oklch(.52 .11 80)',
      ok: 'oklch(.50 .13 150)', ko: 'oklch(.50 .19 25)', av: 'oklch(.53 .12 70)',
      term: '#1a1022', 'term-barra': '#24172e', 'term-borde': '#3d2a4b', 'term-tinta': '#f7eef6', 'term-gris': '#b9a6bf', 'term-prompt': 'oklch(.81 .13 195)' } },
  f: { nombre: 'F · Titanio', por: 'El gris del titanio del Guggenheim. Pensada para claro, que es como mejor se ve en una sala con luz; en oscuro, acero. Los grupos son materiales: ocre, acero, verde ría y ciruela.',
    oscuro: { fondo: '#1b2026', caja: '#232a31', tenue: '#39424c', tinta: '#eef1f4', gris: '#9aa5b1',
      root: 'oklch(.82 .11 80)', shared: 'oklch(.78 .07 245)', modules: 'oklch(.80 .08 185)', frontend: 'oklch(.76 .10 330)',
      ok: 'oklch(.82 .15 150)', ko: 'oklch(.71 .18 28)', av: 'oklch(.85 .13 85)',
      term: '#12161a', 'term-barra': '#1f252b', 'term-borde': '#39424c', 'term-tinta': '#eef1f4', 'term-gris': '#9aa5b1', 'term-prompt': 'oklch(.80 .10 200)' },
    claro: { fondo: '#e9ecef', caja: '#f7f8f9', tenue: '#c3c9d0', tinta: '#1b2128', gris: '#4c5560',
      root: 'oklch(.52 .11 75)', shared: 'oklch(.45 .08 245)', modules: 'oklch(.46 .08 185)', frontend: 'oklch(.44 .12 330)',
      ok: 'oklch(.48 .13 150)', ko: 'oklch(.48 .19 28)', av: 'oklch(.50 .12 70)',
      term: '#1b2128', 'term-barra': '#262d35', 'term-borde': '#39424c', 'term-tinta': '#eef1f4', 'term-gris': '#9aa5b1', 'term-prompt': 'oklch(.80 .10 200)' } },
};
// Las paletas de un evento viven en su flavour (flavours/<nombre>/flavour.json):
// las añade deck/flavour.js, que se carga después de este fichero.
const PALETAS_ORDEN = ['a', 'c', 'd', 'e', 'f'];

// De OKLCH (o hex) a hex, para quien no entiende oklch() (xterm).
function paletaHex(c) {
  if (/^#[0-9a-f]{6}$/i.test(c)) return c;
  const [L, C, H] = c.match(/oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)/).slice(1).map(Number);
  const a = C * Math.cos((H * Math.PI) / 180), b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return '#' + [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
    .map((v) => { v = Math.min(1, Math.max(0, v)); v = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055; return Math.round(v * 255).toString(16).padStart(2, '0'); }).join('');
}

// Las variables CSS del deck para una paleta y un modo. null para «a»: la de viaje.css, sin tocar.
// Lo que no es un color de la paleta (superficies, trazos, halos) se mezcla a partir de ella.
function paletaVariables(id, modo) {
  const p = PALETAS[id]?.[modo];
  if (!p || id === 'a') return null;
  const mezcla = (a, b, n) => `color-mix(in srgb, ${a} ${n}%, ${b})`;
  const oscuro = modo === 'oscuro', acento = p.modules;
  return {
    '--fondo': p.fondo, '--caja': p.caja, '--tenue': p.tenue, '--tinta': p.tinta, '--gris': p.gris,
    '--azul': acento, '--violeta': p.root, '--verde': p.ok, '--rojo': p.ko, '--oro': p.av,
    '--grupo-1': p.root, '--grupo-2': p.shared, '--grupo-3': p.modules, '--grupo-4': p.frontend,
    '--term': p.term, '--term-barra': p['term-barra'], '--term-borde': p['term-borde'],
    '--nodo-arriba': mezcla(p.tinta, p.caja, oscuro ? 5 : 0), '--marco': oscuro ? mezcla('#000', p.fondo, 30) : p.caja,
    '--barra': mezcla(p.tinta, p.caja, oscuro ? 4 : 6), '--codigo': oscuro ? mezcla('#000', p.fondo, 18) : p.caja,
    '--boton-gris': mezcla(p.tenue, p.caja, 80), '--cable': mezcla(acento, p.tenue, 25), '--pista': mezcla(p.tenue, p.fondo, 60),
    '--pista-punto': mezcla(acento, p.tenue, 45), '--via-inicio': mezcla(acento, p.fondo, 30), '--punto': mezcla(p.tenue, p.fondo, 55),
    '--punto-borde': p.tenue, '--maqueta': mezcla(p.tenue, p.caja, 60), '--maqueta-2': mezcla(p.tenue, p.caja, 35),
    '--sobre-azul': oscuro ? p.fondo : '#fff', '--sobre-oro': oscuro ? p.fondo : '#fff', '--pomo': p.tinta,
    '--halo-azul': mezcla(acento, p.fondo, oscuro ? 16 : 12), '--halo-oro': mezcla(p.av, p.fondo, oscuro ? 14 : 12),
    '--halo-violeta': mezcla(p.root, p.fondo, oscuro ? 16 : 12), '--halo-rojo': mezcla(p.ko, p.fondo, oscuro ? 14 : 12),
  };
}

// El tema de xterm para una paleta: la terminal es oscura en los dos modos, con el estado del oscuro.
function paletaTerminal(id) {
  const p = PALETAS[id]?.oscuro ?? PALETAS.a.oscuro, h = paletaHex;
  return {
    background: h(p.term), foreground: h(p['term-tinta']), cursor: h(p.av), cursorAccent: h(p.term), selectionBackground: '#2b4a7a',
    black: '#484f58', white: '#b1bac4', red: h(p.ko), green: h(p.ok), yellow: h(p.av), blue: h(p.modules), magenta: h(p.root),
    cyan: h(p['term-prompt']), brightBlack: h(p['term-gris']), brightWhite: '#ffffff',
  };
}

// Dónde se recuerda la paleta: una por flavour (deck/flavour.js pone FLAVOUR), porque los flavours
// publicados comparten origen y la de uno no tiene por qué existir en otro.
const clavePaleta = () => 'paleta' + (globalThis.FLAVOUR && globalThis.FLAVOUR !== 'neutro' ? '.' + globalThis.FLAVOUR : '');
// La paleta elegida: ?paleta=, o la última (localStorage), o la del flavour (PALETA_POR_DEFECTO, de
// deck/flavour.js), o «a».
function paletaElegida() {
  let id = new URLSearchParams(location.search).get('paleta');
  try { id ??= localStorage.getItem(clavePaleta()); } catch { /* sin almacenamiento */ }
  const defecto = PALETAS_ORDEN.includes(globalThis.PALETA_POR_DEFECTO) ? globalThis.PALETA_POR_DEFECTO : 'a';
  return PALETAS_ORDEN.includes(id) ? id : defecto;
}
// Pone las variables de una paleta en <html>, en el modo que tenga (data-tema).
function aplicarPaletaCSS(id) {
  const raiz = document.documentElement, modo = raiz.dataset.tema === 'claro' ? 'claro' : 'oscuro';
  for (const k of [...raiz.style]) if (k.startsWith('--')) raiz.style.removeProperty(k);
  for (const [k, v] of Object.entries(paletaVariables(id, modo) ?? {})) raiz.style.setProperty(k, v);
  raiz.dataset.paleta = id;
}

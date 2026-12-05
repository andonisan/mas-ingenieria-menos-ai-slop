// El flavour: la charla es la misma en cualquier evento, y lo de cada evento (su nombre, la fecha, su
// paleta, sus guiños y lo que solo se dice allí) vive en flavours/<nombre>/. «neutro» es la base: el
// título y nada más.
//
// Contrato con la página:
// - Se carga después de paletas.js (si la página lo usa) y antes de motor.js.
// - El flavour lo elige ?flavour=<nombre> en la URL (para probar en local) o, si no, el
//   <meta name="flavour" content="<nombre>"> que deja scripts/publica.mjs en la página publicada. Sin
//   ninguno de los dos, «neutro».
// - Pone <body data-flavour="<nombre>">, y window.FLAVOUR para quien lo necesite.
// - Rellena los huecos data-flavour="evento|fecha|firma": evento, el nombre del evento; fecha, la
//   fecha y el lugar («<b>30.01.2027</b> Bilbao»); firma, la del flavour si la trae. Un hueco que se
//   queda vacío se esconde (hidden); lo que ya traiga el HTML es lo que sale si el flavour no dice nada.
// - Las paletas que trae un flavour se añaden a las de paletas.js, y la suya es la de por defecto
//   (window.PALETA_POR_DEFECTO): la tecla P, ?paleta= o la que se recuerde siguen mandando.
// - Su CSS (flavours/<nombre>/flavour.css) va en un <style> al final de <head>.
// - Lo que solo se dice en ese evento (flavours/<nombre>/guion.md) va detrás de las notas del paso.
//
// El bloque FLAVOURS lo escribe scripts/sync-deck.mjs desde flavours/: pnpm sync, y pnpm check dice si
// está al día. En local lleva todos los flavours; en la página publicada, publica.mjs deja solo el suyo.

/*FLAVOURS:inicio — lo escribe scripts/sync-deck.mjs desde flavours/. No editar a mano.*/
const FLAVOURS = {
 "bilbostack": {
  "nombre": "Bilbostack 2027",
  "titulo": "Más ingeniería = menos AI slop",
  "evento": "Bilbostack 2027",
  "fecha": "30.01.2027",
  "lugar": "Bilbao",
  "slotMin": 45,
  "paleta": "b",
  "paletas": {
   "b": {
    "nombre": "B · Bilbostack",
    "por": "El teal de bilbostack.com y los tonos de su logo: rosa, agua, cian y púrpura para los grupos. El estado se queda fuera del logo, que ya tiene rojo y amarillo.",
    "oscuro": {
     "fondo": "#08262e",
     "caja": "#0b2f38",
     "tenue": "#1b4650",
     "tinta": "#f1f6f5",
     "gris": "#8fb3b5",
     "root": "oklch(.72 .15 318)",
     "shared": "oklch(.80 .08 190)",
     "modules": "oklch(.72 .13 232)",
     "frontend": "oklch(.68 .20 358)",
     "ok": "oklch(.82 .16 150)",
     "ko": "oklch(.67 .21 28)",
     "av": "oklch(.85 .16 85)",
     "term": "#061d23",
     "term-barra": "#0b2f38",
     "term-borde": "#1b4650",
     "term-tinta": "#eaf3f2",
     "term-gris": "#8fb3b5",
     "term-prompt": "oklch(.80 .08 190)"
    },
    "claro": {
     "fondo": "#eef5f4",
     "caja": "#ffffff",
     "tenue": "#c5dad8",
     "tinta": "#08262e",
     "gris": "#3f5f62",
     "root": "oklch(.47 .18 318)",
     "shared": "oklch(.48 .08 195)",
     "modules": "oklch(.47 .14 240)",
     "frontend": "oklch(.50 .20 0)",
     "ok": "oklch(.50 .13 150)",
     "ko": "oklch(.50 .19 28)",
     "av": "oklch(.55 .12 70)",
     "term": "#08262e",
     "term-barra": "#0b2f38",
     "term-borde": "#1b4650",
     "term-tinta": "#eaf3f2",
     "term-gris": "#8fb3b5",
     "term-prompt": "oklch(.80 .08 190)"
    }
   }
  },
  "css": "/* Bilbostack 2027: los guiños de deck/guino.html que se quedan, sin el logo (el logo como imagen,\n   solo con permiso de la organización). La paleta es la «b» (flavour.json); aquí, lo demás:\n   - el título apilado, con los nueve colores del logo debajo, solo en la portada y en la de gracias;\n   - la fecha en la píldora rosa de bilbostack.com.\n   Fuera, a propósito: un color del logo por bloque (en el orden del logo se lee como progreso, y los\n   decks no enseñan cuánto queda), las franjas del logo y la «o» de «Bilbo» en los nodos. */\nbody[data-flavour=\"bilbostack\"]{\n  --bs-amarillo:#fcb817;--bs-naranja:#f08a17;--bs-rojo:#e2241b;--bs-rosa:#e1287c;--bs-purpura:#991b80;\n  --bs-violeta:#7e31a2;--bs-azul:#2e2e83;--bs-cian:#019cd1;--bs-agua:#79c9c5;\n}\nbody[data-flavour=\"bilbostack\"] :is(.s[data-ov=\"portada\"],.s[data-ov=\"gracias\"]) h1{--p:.011em;text-shadow:\n  calc(var(--p)*-1) calc(var(--p)*1.6) 0 var(--bs-amarillo),calc(var(--p)*-2) calc(var(--p)*3.2) 0 var(--bs-naranja),\n  calc(var(--p)*-3) calc(var(--p)*4.8) 0 var(--bs-rojo),calc(var(--p)*-4) calc(var(--p)*6.4) 0 var(--bs-rosa),\n  calc(var(--p)*-5) calc(var(--p)*8) 0 var(--bs-purpura),calc(var(--p)*-6) calc(var(--p)*9.6) 0 var(--bs-violeta),\n  calc(var(--p)*-7) calc(var(--p)*11.2) 0 var(--bs-azul),calc(var(--p)*-8) calc(var(--p)*12.8) 0 var(--bs-cian),\n  calc(var(--p)*-9) calc(var(--p)*14.4) 0 var(--bs-agua)}\nbody[data-flavour=\"bilbostack\"] :is(.s[data-ov=\"portada\"],.s[data-ov=\"gracias\"]) h1 span{text-shadow:inherit}\nbody[data-flavour=\"bilbostack\"] :is(.s[data-ov=\"portada\"],.s[data-ov=\"gracias\"]).on h1{animation:bs-apila 1.1s cubic-bezier(.16,1,.3,1) both}\n@keyframes bs-apila{from{--p:0px;text-shadow:none;transform:translateY(.12em)}}\n@media (prefers-reduced-motion:reduce){body[data-flavour=\"bilbostack\"] .s h1{animation:none!important}}\nbody[data-flavour=\"bilbostack\"] [data-flavour=\"fecha\"]{color:var(--gris);letter-spacing:.04em;text-transform:none}\nbody[data-flavour=\"bilbostack\"] [data-flavour=\"fecha\"] b{display:inline-block;color:#fff;background:var(--bs-rosa);padding:.15em .55em;border-radius:.35em;margin-right:.35em}\n",
  "notas": {
   "portada#0": "<p>En la portada, Bilbostack 2027 y la fecha en la píldora rosa.</p>",
   "gracias#0": "<p>Eskerrik asko, Bilbostack.</p>"
  }
 }
};
/*FLAVOURS:fin*/

(() => {
  const pedido = new URLSearchParams(location.search).get('flavour') ?? document.querySelector('meta[name="flavour"]')?.content ?? 'neutro';
  const nombre = Object.hasOwn(FLAVOURS, pedido) ? pedido : 'neutro';
  const f = FLAVOURS[nombre] ?? {};
  window.FLAVOUR = nombre;

  // Las paletas de los flavours que haya (en la página publicada, solo las del suyo), en orden.
  if (typeof PALETAS !== 'undefined' && typeof PALETAS_ORDEN !== 'undefined') {
    for (const otro of Object.values(FLAVOURS)) {
      for (const [id, p] of Object.entries(otro.paletas ?? {})) {
        PALETAS[id] = p;
        if (!PALETAS_ORDEN.includes(id)) PALETAS_ORDEN.push(id);
      }
    }
    PALETAS_ORDEN.sort();
  }
  window.PALETA_POR_DEFECTO = f.paleta ?? 'a';

  if (f.css) {
    const estilo = document.createElement('style');
    estilo.dataset.flavour = nombre;
    estilo.textContent = f.css;
    document.head.append(estilo);
  }

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const VALORES = {
    evento: () => f.evento ? esc(f.evento) : '',
    fecha: () => [f.fecha && `<b>${esc(f.fecha)}</b>`, f.lugar && esc(f.lugar)].filter(Boolean).join(' '),
    firma: () => f.firma ? esc(f.firma) : '',
  };
  function rellenar() {
    document.body.dataset.flavour = nombre;
    for (const e of document.querySelectorAll('[data-flavour]')) {
      const valor = VALORES[e.dataset.flavour]?.() ?? '';
      if (valor) e.innerHTML = valor;
      e.hidden = !e.textContent.trim();
    }
  }
  if (document.body) rellenar(); else addEventListener('DOMContentLoaded', rellenar);

  // Las notas del paso: lo de siempre (motor.js) y, detrás, lo de este evento.
  if (f.notas) addEventListener('paso', () => {
    if (typeof pasos === 'undefined' || typeof notas === 'undefined') return;
    const extra = f.notas[pasos[actual].ov + '#' + pasos[actual].at];
    if (extra && !notas.querySelector('.del-flavour')) notas.insertAdjacentHTML('beforeend', `<div class="del-flavour">${extra}</div>`);
  });
})();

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
 "neutro": {
  "nombre": "Neutro",
  "titulo": "Más ingeniería = menos AI slop",
  "evento": null,
  "fecha": null,
  "lugar": null,
  "slotMin": 45,
  "paleta": "a"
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

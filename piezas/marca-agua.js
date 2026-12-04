// La marca de agua del creador: «2000 LYRICS • 2000 LYRICS •» escrito en un círculo chiquito que gira (una vuelta
// cada 8 s), con un puntito en el centro; blanca, arriba a la derecha del video. La aprobó en «Amanece» (2026-12-04)
// y va en todos sus videos (preferencias.md), no en las portadas.
// Cada plano la llama al final de su dibuja, antes del fundido a negro:
//   import { marcaDeAgua } from "#piezas/marca-agua.js";   ...   marcaDeAgua(g, { t });
// Opciones: marcaDeAgua(g, { t, zona: { x, y, w, h }, texto: "2000 LYRICS", radio: 34, tam: 21, alfa: 0.9, vuelta: 8 })
// - t: el segundo del video (para que gire). zona: el rectángulo del video en el lienzo (por defecto, 1080 × 1920
//   entero; en el estilo Ansiedad, el de fondo/formato.json, porque el render se recorta a él).
// (el texto se dibuja al llamarla, nunca al cargar el módulo: así no se pierden las tildes de los subtítulos).

import { GlobalFonts } from "@napi-rs/canvas";

let fuente = false;
function cargaFuente() {
  if (fuente) return;
  GlobalFonts.registerFromPath(new URL("../letra/SofiaSansExtraCondensed-Black.ttf", import.meta.url).pathname, "SofiaXC");
  fuente = true;
}

export function marcaDeAgua(g, { t = 0, zona = { x: 0, y: 0, w: 1080, h: 1920 }, texto = "2000 LYRICS", radio = 34, tam = 21, alfa = 0.9, vuelta = 8 } = {}) {
  cargaFuente();
  const M = 34, cx = zona.x + zona.w - M - radio, cy = zona.y + M + radio;
  const txt = `${texto} • ${texto} • `;
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = "source-over"; g.filter = "none";
  g.globalAlpha = alfa;
  g.font = `${tam}px SofiaXC`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff";
  const ancho = [...txt].map((c) => g.measureText(c).width + 2);
  const k = (Math.PI * 2) / ancho.reduce((x, y) => x + y, 0); // las letras, repartidas por toda la vuelta
  let ang = (t / vuelta) * Math.PI * 2;
  [...txt].forEach((c, i) => {
    const a = ang + (ancho[i] / 2) * k;
    g.save(); g.translate(cx + radio * Math.cos(a), cy + radio * Math.sin(a)); g.rotate(a + Math.PI / 2);
    g.fillText(c, 0, 0); g.restore();
    ang += ancho[i] * k;
  });
  g.beginPath(); g.arc(cx, cy, tam * 0.19, 0, Math.PI * 2); g.fill(); // el puntito del centro
  g.restore();
}

// «...kilómetros, lo que mide una ciudad.»
// Otro sitio: una ciudad de noche, y encima, flotando, la estrella de neutrones, tan ancha como la ciudad entera.
// - Fotograma 0 («kilómetros»): la bola azul baja desde arriba, frenando, y se queda sobre la ciudad, que se tiñe de
//   su luz; debajo, una cota de lado a lado: «20 km».
// - «ciudad»: las ventanas se encienden de izquierda a derecha. Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";

export const desde = "kilometros";

const { suave: su, tramo: tr, mez, entra, azar } = k;
const f9 = v.frase(9);
const T0 = f9.t("kilometros"), Tciu = f9.t("ciudad");
const X0 = 180, X1 = 900, SUELO = 1440;
const B = [540, 900], RB = (X1 - X0) / 2;

// los edificios, de dos filas (los de detrás, más oscuros)
const az = azar(61), EDIF = [];
for (const fila of [0, 1]) {
  let x = X0 - 10;
  while (x < X1) {
    const w = 40 + az() * 60, h = (fila ? 120 : 200) + az() * (fila ? 180 : 260);
    EDIF.push({ x, w: Math.min(w, X1 + 10 - x), h, fila, ventanas: [] });
    x += w + (fila ? 2 : 6);
  }
}
for (const e of EDIF) for (let y = SUELO - e.h + 16; y < SUELO - 14; y += 22) for (let x = e.x + 8; x < e.x + e.w - 10; x += 16) e.ventanas.push([x, y, az()]);

export function dibuja(g, t) {
  // el cielo de noche, teñido de azul por la bola
  const cg = g.createLinearGradient(0, 0, 0, SUELO);
  cg.addColorStop(0, "#050816"); cg.addColorStop(0.6, "#0f1a44"); cg.addColorStop(1, "#24356e");
  g.fillStyle = cg; g.fillRect(0, 0, 1080, SUELO);
  g.fillStyle = "#07080f"; g.fillRect(0, SUELO, 1080, 480);
  // la bola: baja y frena
  const baja = entra(tr(t, T0 - 0.08, T0 + 0.55));
  const by = mez(-500, B[1], baja);
  k.brillo(g, B[0], by, RB * 3.4, "azul", 0.8);
  k.estrella(g, "azul", B[0], by, RB, t * 0.5, 0.3);
  // la ciudad, a contraluz, con sus ventanas encendiéndose de izquierda a derecha en «ciudad»
  for (const e of EDIF.filter((q) => q.fila === 1).concat(EDIF.filter((q) => q.fila === 0))) {
    const eg = g.createLinearGradient(0, SUELO - e.h, 0, SUELO);
    eg.addColorStop(0, e.fila ? "#1c2546" : "#121830"); eg.addColorStop(1, "#06070e");
    g.fillStyle = eg; g.fillRect(e.x, SUELO - e.h, e.w, e.h);
    g.fillStyle = "rgba(150,190,255,0.35)"; g.fillRect(e.x, SUELO - e.h, e.w, 3);
    for (const [wx, wy, r] of e.ventanas) {
      const on = tr(t, Tciu - 0.35 + ((wx - X0) / (X1 - X0)) * 0.5 + r * 0.1, Tciu - 0.25 + ((wx - X0) / (X1 - X0)) * 0.5 + r * 0.1);
      const base = r < 0.25 ? 0.9 : 0;
      const al = Math.max(base, on * (r < 0.8 ? 1 : 0));
      if (al > 0) { g.fillStyle = `rgba(255,${200 + r * 40},${120 + r * 60},${al * (e.fila ? 0.6 : 0.9)})`; g.fillRect(wx, wy, 7, 10); }
    }
  }
  // la luz de la bola sobre los tejados
  k.brillo(g, 540, SUELO - 300, 1300, "azul", 0.3 * baja);
  // la cota: «20 km», de lado a lado de la bola y de la ciudad
  const al = tr(t, T0 + 0.35, T0 + 0.6);
  if (al > 0) {
    const y = SUELO - 520 + 0 * al;
    g.save(); g.globalAlpha *= al; g.strokeStyle = "#ffffff"; g.fillStyle = "#ffffff"; g.lineWidth = 6;
    g.beginPath(); g.moveTo(X0 + 20, y); g.lineTo(X1 - 20, y); g.stroke();
    for (const [x, d] of [[X0, 1], [X1, -1]]) {
      g.beginPath(); g.moveTo(x, y - 34); g.lineTo(x, y + 34); g.stroke();
      g.beginPath(); g.moveTo(x + 4 * d, y); g.lineTo(x + 34 * d, y - 18); g.lineTo(x + 34 * d, y + 18); g.closePath(); g.fill();
    }
    g.restore();
    k.pastilla(g, 540, y, "20", "km", "190,215,255", al, 96);
  }
}

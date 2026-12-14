// «¿Un motín? ¿Un asesinato? ¿O los del Dei Gratia, para cobrar la recompensa?»
// Teatro de sombras en la pared del despacho, a la luz de la lámpara. «motín»: las sombras de los marineros rodean al
// capitán con los brazos en alto. «asesinato»: la sombra de un cuchillo baja; el capitán cae. «Dei Gratia»: la
// sombra de otro barco; «recompensa»: sobre la mesa, cae una lluvia de monedas de oro.
import * as k from "#kit";
import { v } from "#voz";
import { cuarto, lampara, persona, acabado } from "../mundo.js";

export const desde = (v) => v.frase(16).inicio;
const f = v.frase(16);
const Tmot = f.t("motin"), Tase = f.t("asesinato"), Tdei = f.t("dei"), Trec = f.t("recompensa"), Fin = v.frase(17).inicio;
const azM = k.azar(77);
export const MONEDAS = Array.from({ length: 40 }, (_, i) => ({ t: Trec - 0.3 + i * 0.03, x: 380 + azM() * 320, r: 30 + azM() * 12, h: azM() }));
export const momentos = { motin: Tmot, cuchillo: Tase + 0.35, barco: Tdei, monedas: Trec - 0.25 };

function sombra(g, fn) {
  g.save(); g.shadowColor = "rgba(18,9,4,0.9)"; g.shadowBlur = 18; g.globalAlpha *= 0.85; fn(); g.restore();
}

export function dibuja(g, t) {
  cuarto(g, t, { luz: [540, 1500], calor: 1, suelo: 1400, tono: "120,80,45" });
  // el círculo de luz en la pared
  g.save(); g.globalCompositeOperation = "lighter";
  const h = g.createRadialGradient(540, 900, 0, 540, 900, 650); h.addColorStop(0, "rgba(255,190,110,0.35)"); h.addColorStop(1, "rgba(255,150,60,0)");
  g.fillStyle = h; g.fillRect(0, 200, 1080, 1400); g.restore();
  const m1 = k.suave(k.tramo(t, Tmot - 0.2, Tmot + 0.3)) * (1 - k.suave(k.tramo(t, Tdei - 0.4, Tdei - 0.05)));
  const cae = k.suave(k.tramo(t, Tase + 0.35, Tase + 0.9));
  if (m1 > 0.01) sombra(g, () => {
    g.globalAlpha *= m1;
    // el capitán en el centro (cae tras la cuchillada)
    g.save(); g.translate(540, 1300); g.rotate(-1.2 * cae); persona(g, 0, 0, 520, "capitan", { col: "#120904" }); g.restore();
    // marineros alrededor con los brazos en alto
    [[230, 0], [380, 1], [720, 1], [870, 0]].forEach(([x, i]) => { const sube = 0.5 + 0.5 * Math.sin(t * 6 + x); persona(g, x, 1330, 470 + i * 40, "marinero", { col: "#120904", brazos: 0.6 + 0.4 * sube }); });
    // el cuchillo
    const cu = k.suave(k.tramo(t, Tase - 0.15, Tase + 0.35));
    if (cu > 0.01) { g.save(); g.translate(700, 700); g.rotate(-0.9 + 1.6 * cu); g.fillStyle = "#120904"; g.beginPath(); g.moveTo(0, 0); g.lineTo(-40, -30); g.lineTo(-330, -6); g.lineTo(-40, 26); g.closePath(); g.fill(); g.fillRect(0, -16, 110, 32); g.restore(); }
  });
  // la sombra del otro barco
  const b = k.suave(k.tramo(t, Tdei - 0.2, Tdei + 0.4));
  if (b > 0.01) sombra(g, () => {
    g.globalAlpha *= b; g.fillStyle = "#120904"; g.translate(540 + (1 - b) * 200, 1150);
    g.beginPath(); g.moveTo(-380, 0); g.lineTo(400, 0); g.lineTo(330, 110); g.lineTo(-330, 110); g.closePath(); g.fill();
    for (const [x, hh] of [[-120, 620], [160, 580]]) { g.fillRect(x - 8, -hh, 16, hh); for (let i = 0; i < 4; i++) { const w = 260 - i * 50; g.beginPath(); g.moveTo(x - w / 2, -hh + 40 + i * 130); g.lineTo(x + w / 2, -hh + 40 + i * 130); g.lineTo(x + w / 2 + 20, -hh + 150 + i * 130); g.lineTo(x - w / 2 - 20, -hh + 150 + i * 130); g.closePath(); g.fill(); } }
  });
  // la mesa y las monedas
  g.fillStyle = "#2a1a0e"; g.fillRect(0, 1480, 1080, 440);
  g.fillStyle = "rgba(255,190,120,0.15)"; g.fillRect(0, 1480, 1080, 8);
  let pila = 0;
  for (const m of MONEDAS) {
    const u = k.tramo(t, m.t, m.t + 0.35); if (u <= 0) continue;
    const y = k.mez(-80, 1560 - pila * 9 - m.h * 20, u * u);
    if (u >= 1) pila++;
    const gr = g.createRadialGradient(m.x - m.r * 0.3, y - m.r * 0.2, 2, m.x, y, m.r);
    gr.addColorStop(0, "#fff2b0"); gr.addColorStop(0.5, "#e0a830"); gr.addColorStop(1, "#7a5010");
    g.fillStyle = gr; g.beginPath(); g.ellipse(m.x, y, m.r, u >= 1 ? m.r * 0.35 : m.r * (0.4 + 0.6 * Math.abs(Math.sin(t * 12 + m.x))), 0, 0, Math.PI * 2); g.fill();
  }
  const brilla = k.suave(k.tramo(t, Trec, Trec + 0.6));
  if (brilla > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; const h2 = g.createRadialGradient(540, 1540, 0, 540, 1540, 400); h2.addColorStop(0, `rgba(255,200,90,${0.35 * brilla})`); h2.addColorStop(1, "rgba(255,160,40,0)"); g.fillStyle = h2; g.fillRect(140, 1140, 800, 800); g.restore(); }
  lampara(g, 540, 1420, 55, t, 1, 0.05);
  acabado(g, t, { frio: 0.02 });
}

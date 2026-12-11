// «…lo que te crecen las uñas.»
// Otro sitio: de cerca, la punta de un dedo sobre una regla. Se entra con un corte en «lo».
// - Fotograma 0: el dedo, de lado, con la uña corta junto al cero de la regla.
// - «crecen las uñas»: la uña crece a lo largo de la regla hasta la marca de 3,8 cm, que se enciende; se queda quieta.
import * as k from "#kit";
import { v } from "#voz";

const f11 = v.frase(11);
export const desde = (vv) => f11.t("te") - 0.24;      // «lo» de «lo que te crecen»
export const entrada = "corte";

const { suave: su, tramo: tr, mez } = k;
const Tcre = f11.t("crecen"), Tunas = f11.t("unas");
export const momentos = { marca: Tunas + 0.25 };

const CM = 150;                     // px por centímetro
const X0 = 250, YR = 1180;          // el cero de la regla y su borde de arriba
const crece = (t) => su(tr(t, Tcre - 0.2, Tunas + 0.25));

function regla(g, t) {
  // la regla de madera amarilla
  g.save();
  k.redondo(g, 60, YR, 1100, 190, 10);
  const rg = g.createLinearGradient(0, YR, 0, YR + 190);
  rg.addColorStop(0, "#ffe08a"); rg.addColorStop(0.15, "#f5c654"); rg.addColorStop(1, "#c99428");
  g.fillStyle = rg; g.fill();
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.25; g.drawImage(k.manchas, 60, YR, 1100, 190); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  // las rayas
  g.strokeStyle = "#3a2a10"; g.fillStyle = "#3a2a10"; g.font = "bold 44px Figtree, sans-serif"; g.textAlign = "center";
  for (let mm = -10; mm <= 50; mm++) {
    const x = X0 + (mm * CM) / 10; if (x < 70 || x > 1150) continue;
    const L = mm % 10 === 0 ? 70 : mm % 5 === 0 ? 46 : 28;
    g.lineWidth = mm % 10 === 0 ? 4 : 2.5; g.beginPath(); g.moveTo(x, YR); g.lineTo(x, YR + L); g.stroke();
    if (mm % 10 === 0 && mm >= 0) g.fillText(String(mm / 10), x, YR + 120);
  }
  g.restore();
  // la marca de 3,8 cm
  const al = su(tr(t, Tunas + 0.1, Tunas + 0.35));
  if (al > 0) {
    const x = X0 + 3.8 * CM;
    g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,90,70,${al})`; g.lineWidth = 7; g.beginPath(); g.moveTo(x, YR - 260); g.lineTo(x, YR + 80); g.stroke(); g.restore();
    k.pastilla(g, x, YR - 330, "3,8 cm", "", "255,120,100", al, 86);
  }
}

function dedo(g, t) {
  const u = crece(t), largo = mez(8, 3.8 * CM, u);   // lo que sobresale la uña desde el cero
  g.save();
  // el dedo, de lado, viene desde la izquierda y su punta llega al cero
  const yb = YR - 20;                                // el borde de abajo del dedo, apoyado sobre la regla
  g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(X0 - 300, YR + 6, 420, 16, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(-60, yb - 230); g.lineTo(X0 - 120, yb - 220); g.quadraticCurveTo(X0 + 20, yb - 200, X0 + 10, yb - 80);
  g.quadraticCurveTo(X0, yb, X0 - 100, yb); g.lineTo(-60, yb); g.closePath();
  const sg = g.createLinearGradient(0, yb - 230, 0, yb);
  sg.addColorStop(0, "#f2b896"); sg.addColorStop(0.45, "#e09a76"); sg.addColorStop(1, "#a8614a");
  g.fillStyle = sg; g.fill();
  g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.15; g.drawImage(k.manchas, -60, yb - 240, X0 + 100, 260); g.restore();
  // las arrugas del nudillo
  g.strokeStyle = "rgba(120,60,40,0.4)"; g.lineWidth = 3;
  for (const dx of [0, 18, 36]) { g.beginPath(); g.moveTo(60 + dx, yb - 215); g.quadraticCurveTo(48 + dx, yb - 160, 62 + dx, yb - 110); g.stroke(); }
  // la uña: encima del dedo, de la cutícula hacia la punta, y lo que crece sobresale
  const n0 = X0 - 230, n1 = X0 - 20 + largo;
  g.beginPath(); g.moveTo(n0, yb - 222); g.quadraticCurveTo(n0 + 20, yb - 250, n0 + 90, yb - 250);
  g.lineTo(n1 - 30, yb - 246); g.quadraticCurveTo(n1 + 8, yb - 244, n1 + 10, yb - 200); g.lineTo(n1 - 6, yb - 198);
  g.lineTo(X0 - 10, yb - 205); g.lineTo(n0 + 10, yb - 205); g.closePath();
  const ng = g.createLinearGradient(0, yb - 252, 0, yb - 198);
  ng.addColorStop(0, "#fff1ee"); ng.addColorStop(0.5, "#f4c8c0"); ng.addColorStop(1, "#d99a90");
  g.fillStyle = ng; g.fill();
  // la parte que sobresale, blanca
  if (n1 > X0 - 10) {
    g.save(); g.clip(); const wg = g.createLinearGradient(0, yb - 252, 0, yb - 198); wg.addColorStop(0, "#ffffff"); wg.addColorStop(1, "#e8e2da"); g.fillStyle = wg; g.fillRect(X0 - 10, yb - 260, n1 - X0 + 30, 70); g.restore();
  }
  // el brillo de la uña
  g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 4; g.beginPath(); g.moveTo(n0 + 60, yb - 240); g.lineTo(Math.min(n1 - 40, X0 + 40), yb - 238); g.stroke();
  g.restore();
}

export function dibuja(g, t) {
  // una mesa con luz cálida
  const bg = g.createRadialGradient(560, 1100, 100, 560, 1100, 1300);
  bg.addColorStop(0, "#3a2c46"); bg.addColorStop(1, "#0c0912");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  regla(g, t);
  dedo(g, t);
}

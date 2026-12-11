// «En la Gran Barrera de Coral, millones de corales sueltan sus huevos a la vez después de la luna llena. Sin ella,
// perderían su reloj.»
// Otro sitio: bajo el agua, de noche, en el arrecife. Se entra con un corte en «En».
// - Fotograma 0: el arrecife de colores (ramas, cerebros, abanicos) con la luz de la Luna que entra desde arriba.
// - «sueltan»: de todos los corales a la vez sube una nube de huevos rosados; la cámara sube con ellos.
// - «luna llena»: arriba, a través del agua, la Luna llena brilla y sus rayos se encienden.
// - «Sin ella»: la Luna de arriba se apaga, los rayos también; los huevos dejan de subir y se apagan; el arrecife se
//   queda a oscuras, quieto, antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { luna } from "../mundo.js";

export const desde = "en#2";
export const entrada = "corte";

const { suave: su, tramo: tr, mez, azar, entra } = k;
const f5 = v.frase(5);
const Tsuel = f5.t("sueltan"), Tluna = f5.t("luna"), Tllena = f5.t("llena"), Tsin = f5.t("sin"), Treloj = f5.t("reloj"), Tfin = f5.fin;
export const momentos = { sueltan: Tsuel, luna: Tllena, apaga: Tsin + 0.1 };

// la cámara sube con los huevos
const sube = (t) => 320 * su(tr(t, Tsuel, Tllena + 0.4));
// la luz de la Luna: encendida, más en «luna llena», apagada desde «Sin ella»
const luz = (t) => (0.8 + 0.35 * su(tr(t, Tluna - 0.2, Tllena + 0.2))) * (1 - su(tr(t, Tsin, Tsin + 0.9)));
const oscuro = (t) => su(tr(t, Tsin + 0.2, Treloj + 0.4));

const az = azar(3131);
// los corales, hechos una vez en un lienzo grande (1080 × 1100): el arrecife de abajo
const arrecife = (() => {
  const l = k.lienzo(1080, 1100), c = l.getContext("2d"), r = azar(77);
  // la roca del fondo
  const fg = c.createLinearGradient(0, 300, 0, 1100); fg.addColorStop(0, "#1c3a4a"); fg.addColorStop(1, "#08141c");
  c.fillStyle = fg; c.beginPath(); c.moveTo(0, 520);
  for (let x = 0; x <= 1080; x += 40) c.lineTo(x, 470 + 60 * Math.sin(x / 130) + r() * 40);
  c.lineTo(1080, 1100); c.lineTo(0, 1100); c.closePath(); c.fill();
  c.globalCompositeOperation = "multiply"; c.globalAlpha = 0.5; c.drawImage(k.manchas, 0, 400, 1080, 700); c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
  // ramas
  const rama = (x, y, ang, lar, grosor, col, n) => {
    if (n === 0 || lar < 8) { c.fillStyle = col[1]; c.beginPath(); c.arc(x, y, grosor * 1.1, 0, Math.PI * 2); c.fill(); return; }
    const x2 = x + Math.cos(ang) * lar, y2 = y + Math.sin(ang) * lar;
    const gr = c.createLinearGradient(x, y, x2, y2); gr.addColorStop(0, col[0]); gr.addColorStop(1, col[1]);
    c.strokeStyle = gr; c.lineWidth = grosor; c.lineCap = "round"; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
    rama(x2, y2, ang - 0.35 - r() * 0.3, lar * 0.78, grosor * 0.75, col, n - 1);
    rama(x2, y2, ang + 0.35 + r() * 0.3, lar * 0.78, grosor * 0.75, col, n - 1);
  };
  // cerebros
  const cerebro = (x, y, rad, col) => {
    const bg = c.createRadialGradient(x - rad * 0.3, y - rad * 0.4, rad * 0.1, x, y, rad);
    bg.addColorStop(0, col[0]); bg.addColorStop(0.7, col[1]); bg.addColorStop(1, col[2]);
    c.fillStyle = bg; c.beginPath(); c.ellipse(x, y, rad, rad * 0.75, 0, Math.PI, 0); c.lineTo(x + rad, y + 8); c.lineTo(x - rad, y + 8); c.fill();
    c.save(); c.beginPath(); c.ellipse(x, y, rad, rad * 0.75, 0, Math.PI, 0); c.clip();
    c.strokeStyle = "rgba(20,40,20,0.35)"; c.lineWidth = 3;
    for (let i = -rad; i < rad; i += 12) { c.beginPath(); for (let a = 0; a < rad; a += 4) { const px = x + i + 6 * Math.sin(a / 7 + i), py = y - a; a === 0 ? c.moveTo(px, py) : c.lineTo(px, py); } c.stroke(); }
    c.restore();
  };
  // abanicos
  const abanico = (x, y, rad, col) => {
    c.strokeStyle = col; c.lineWidth = 2.5; c.globalAlpha = 0.85;
    for (let a = -2.6; a < -0.5; a += 0.08) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * rad * 0.5, y + Math.sin(a) * rad * 0.6, x + Math.cos(a) * rad, y + Math.sin(a) * rad); c.stroke(); }
    for (let q = 0.3; q < 1; q += 0.12) { c.beginPath(); c.arc(x, y, rad * q, -2.6, -0.5); c.stroke(); }
    c.globalAlpha = 1;
  };
  const COL = [["#ff6fae", "#ffc2dd"], ["#b06cff", "#e2c4ff"], ["#ff8a3c", "#ffd29a"], ["#3fd6c2", "#b8fff2"], ["#ffd84a", "#fff3b0"]];
  abanico(160, 560, 230, "#c050d8"); abanico(930, 540, 210, "#e0506c");
  for (let i = 0; i < 9; i++) { const x = 60 + i * 120 + r() * 50, cl = COL[i % COL.length]; for (let j = 0; j < 4; j++) rama(x + (r() - 0.5) * 50, 560 + r() * 60, -Math.PI / 2 + (r() - 0.5) * 0.8, 70 + r() * 40, 14, cl, 4); }
  [[300, 640, 110, ["#d8ff8a", "#7fc43a", "#3a6a1a"]], [760, 660, 130, ["#ffe48a", "#e0a53a", "#7a4a14"]], [540, 700, 90, ["#9af0ff", "#3ab0c8", "#145a6a"]]].forEach((b) => cerebro(...b));
  for (let i = 0; i < 7; i++) { const x = 40 + i * 160 + r() * 60, cl = COL[(i + 2) % COL.length]; for (let j = 0; j < 3; j++) rama(x + (r() - 0.5) * 40, 760 + r() * 60, -Math.PI / 2 + (r() - 0.5) * 0.7, 60 + r() * 30, 12, cl, 4); }
  return k.fijar(l);
})();
// de dónde salen los huevos (las puntas del arrecife, en coordenadas del lienzo)
const HUEVOS = Array.from({ length: 1400 }, () => ({ x: 40 + az() * 1000, y: 520 + az() * 260, d: az() * 0.6, v: 200 + az() * 260, w: 20 + az() * 40, f: az() * 6.28, r: 3 + az() * 4.5 }));
const PECES = Array.from({ length: 7 }, () => ({ y: 700 + az() * 500, x0: az() * 1400, v: 40 + az() * 60, s: 0.6 + az() * 0.5, c: az() < 0.5 ? "#ffd84a" : "#4ad0ff" }));

export function dibuja(g, t) {
  const L = luz(t), sb = sube(t), osc = oscuro(t);
  // el agua: de azul claro arriba (la luz) a azul muy oscuro abajo
  const wg = g.createLinearGradient(0, 0, 0, 1920);
  wg.addColorStop(0, k.mezColor("#0a1a3a", "#2a5aa0", Math.min(1, L))); wg.addColorStop(0.5, k.mezColor("#04101f", "#0f3466", Math.min(1, L))); wg.addColorStop(1, "#02070f");
  g.fillStyle = wg; g.fillRect(0, 0, 1080, 1920);
  // la Luna vista desde abajo del agua, borrosa, arriba
  g.save(); g.globalAlpha *= Math.min(1, L) * 0.9;
  luna(g, 540, 200 + sb * 0.3, 120 + 18 * su(tr(t, Tluna - 0.2, Tllena + 0.2)), 0.55, 1.4);
  g.restore();
  // la red de luz de la superficie y los rayos
  g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = 0.18 * L;
  const off = (t * 30) % 600; g.drawImage(k.causticas, -off, -200 + sb * 0.3, 1400, 900); g.drawImage(k.causticas, 1400 - off, -200 + sb * 0.3, 1400, 900);
  g.restore();
  k.rayos(g, t, 1700, L * 1.2, 7, "190,215,255");
  // unos peces que cruzan
  for (const p of PECES) {
    const x = ((p.x0 + p.v * t) % 1400) - 160, y = p.y + sb * 0.6;
    g.save(); g.translate(x, y); g.scale(p.s, p.s); g.globalAlpha *= 0.85 * (1 - 0.7 * osc);
    g.fillStyle = p.c; g.beginPath(); g.ellipse(0, 0, 26, 11, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(-22, 0); g.lineTo(-40, -12); g.lineTo(-40, 12); g.closePath(); g.fill();
    g.fillStyle = "#111"; g.beginPath(); g.arc(14, -3, 3, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  // el arrecife
  const ay = 640 + sb;
  g.drawImage(arrecife, 0, ay);
  // un velo oscuro cuando se apaga la Luna
  if (osc > 0) { g.fillStyle = `rgba(2,5,14,${0.45 * osc})`; g.fillRect(0, 0, 1080, 1920); }
  // los huevos: salen todos a la vez en «sueltan» y suben; sin la Luna se frenan y se apagan
  g.save(); g.globalCompositeOperation = "lighter";
  const apaga = 1 - su(tr(t, Tsin + 0.1, Treloj + 0.3));
  for (const h of HUEVOS) {
    const t0 = Tsuel - 0.1 + h.d;
    if (t < t0) continue;
    const u = t - t0, frena = Math.min(u, Tsin - t0 > 0 ? (Tsin - t0) + Math.max(0, u - (Tsin - t0)) * 0.25 : u);
    const y = ay + h.y - h.v * frena, x = h.x + Math.sin(u * 1.6 + h.f) * h.w * 0.5;
    if (y < -20) continue;
    const al = Math.min(1, u * 4) * apaga;
    if (al <= 0.01) continue;
    const gr = g.createRadialGradient(x, y, 0, x, y, h.r * 2.2);
    gr.addColorStop(0, `rgba(255,190,220,${0.95 * al})`); gr.addColorStop(0.45, `rgba(255,110,170,${0.6 * al})`); gr.addColorStop(1, "rgba(255,80,150,0)");
    g.fillStyle = gr; g.fillRect(x - h.r * 2.2, y - h.r * 2.2, h.r * 4.4, h.r * 4.4);
  }
  g.restore();
}

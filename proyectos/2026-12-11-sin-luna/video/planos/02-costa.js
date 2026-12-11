// «Lo primero que cambiaría es el mar: sin la Luna, solo quedaría la marea del Sol, menos de la mitad de fuerte. Y en
// las costas, cangrejos, caracoles y aves viven de ese vaivén.»
// La costa vista de lado: el cielo, el mar a la izquierda y la playa que sube a la derecha, con sus rocas.
// - Fotograma 0 («Lo primero»): de noche, con la Luna pequeña en el cielo; el agua sube con fuerza por la arena y en
//   «mar» llega arriba: la marca de la marea alta («con Luna») se queda en la arena.
// - «sin la Luna»: la Luna se apaga y el agua baja. En «Sol», amanece: sale el Sol por el horizonte y el cielo se
//   llena de color.
// - «menos de la mitad de fuerte»: el agua vuelve a subir, pero se queda en menos de la mitad («sin Luna»).
// - «Y en las costas»: la cámara se acerca a las rocas, donde el agua va y viene. Llega un cangrejo («cangrejos»),
//   asoman unos caracoles («caracoles») y se posa un ave («aves»); el agua va y viene («vaivén»).
import * as k from "#kit";
import { v } from "#voz";
import { luna } from "../mundo.js";

const f3 = v.frase(3), f4 = v.frase(4);
export const desde = "lo#2";
export const entrada = "corte";

const { suave: su, tramo: tr, mez, claves, entra, azar } = k;
const T0 = f3.inicio, Tmar = f3.t("mar"), Tsin = f3.t("sin"), Tsol = f3.t("sol"), Tmenos = f3.t("menos"), Tfuerte = f3.t("fuerte");
const Ty = f4.inicio, Tcan = f4.t("cangrejos"), Tcar = f4.t("caracoles"), Tave = f4.t("aves"), Tvai = f4.t("vaiven");
export const momentos = { sube: T0, alta: Tmar, sol: Tsol, mitad: Tmenos + 0.3, cangrejo: Tcan, caracoles: Tcar, ave: Tave + 0.55 };

const HOR = 820;                                         // el horizonte
const BAJA = 1330, ALTA = 1100, MEDIA = 1228;            // el agua: marea baja, alta con Luna, alta sin Luna (44 %)
// el suelo, de izquierda a derecha
const SUELO = [[-60, 1800], [0, 1760], [250, 1570], [450, 1340], [650, 1205], [850, 1125], [1080, 1050], [1160, 1030]];
const suelo = (x) => { for (let i = 1; i < SUELO.length; i++) if (x <= SUELO[i][0]) { const [a, b] = [SUELO[i - 1], SUELO[i]], u = (x - a[0]) / (b[0] - a[0]); return mez(a[1], b[1], u); } return 1030; };
// dónde toca el agua la arena para un nivel y
const orilla = (y) => { for (let x = 0; x < 1160; x += 2) if (suelo(x) <= y) return x; return 1160; };

// el nivel del agua
const nivel = claves([
  [T0 - 0.05, BAJA + 10], [Tmar + 0.1, ALTA], [Tsin + 0.35, ALTA + 12], [Tsol - 0.2, BAJA], [Tmenos + 0.35, MEDIA], [Ty, MEDIA + 6],
]);
const agua = (t) => (t < Ty ? nivel(t) : MEDIA + 6 - 26 * Math.sin((t - Ty) * 2.6));

// la cámara: quieta; en «Y en las costas» se acerca a las rocas
const acerca = (t) => su(tr(t, Ty - 0.1, Tcan - 0.05));
const zoom = (t) => mez(mez(1.18, 1.5, su(tr(t, T0, Tmar + 0.3))), 3.1, acerca(t));
const foco = (t) => [mez(620, 760, acerca(t)), mez(1130, 1120, acerca(t))];

// la arena: textura una vez
const arena = (() => {
  const l = k.lienzo(1200, 1000), c = l.getContext("2d");
  c.drawImage(k.tenir(k.ruido(256, 301, 30, 3, "manchas"), "#d8b47a"), 0, 0, 1200, 1000);
  return k.fijar(l);
})();
// las rocas de la orilla
const ROCAS = [[700, 1205, 40, 3], [905, 1132, 46, 11], [610, 1236, 30, 15]];

// el día: 0 de noche, 1 con el Sol ya fuera
const dia = (t) => su(tr(t, Tsol - 0.6, Tsol + 0.9));

function cielo(g, t) {
  const d = dia(t);
  const cg = g.createLinearGradient(0, -200, 0, HOR);
  cg.addColorStop(0, k.mezColor("#050916", "#2f6fc4", d));
  cg.addColorStop(0.6, k.mezColor("#0b1430", "#7fb2e8", d));
  cg.addColorStop(0.9, k.mezColor("#17244a", "#ffc58a", d));
  cg.addColorStop(1, k.mezColor("#22315c", "#ff9a5c", d));
  g.fillStyle = cg; g.fillRect(-400, -400, 1900, HOR + 400);
  // estrellas, que se van con el día
  const az = azar(55);
  for (let i = 0; i < 160; i++) {
    const x = az() * 1080, y = az() * HOR * 0.9, r = 0.8 + az() * 1.6;
    g.fillStyle = `rgba(240,244,255,${(0.3 + az() * 0.6) * (1 - d)})`; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  // la Luna, arriba a la izquierda, se apaga en «sin la Luna»
  const lal = 1 - su(tr(t, Tsin, Tsin + 0.6));
  luna(g, 340, 735, 46, lal, 0.8);
  // el Sol sale por el horizonte, a la derecha
  const sy = mez(HOR + 90, HOR - 20, entra(tr(t, Tsol - 0.5, Tsol + 1.2)));
  if (d > 0) {
    g.save(); g.beginPath(); g.rect(-400, -400, 1900, HOR + 400); g.clip();
    g.globalCompositeOperation = "lighter";
    const h = g.createRadialGradient(880, sy, 10, 880, sy, 520);
    h.addColorStop(0, `rgba(255,230,170,${0.9 * d})`); h.addColorStop(0.2, `rgba(255,190,110,${0.45 * d})`); h.addColorStop(1, "rgba(255,140,60,0)");
    g.fillStyle = h; g.fillRect(360, sy - 520, 1040, 1040);
    g.globalCompositeOperation = "source-over";
    const sg = g.createRadialGradient(872, sy - 10, 5, 880, sy, 78);
    sg.addColorStop(0, "#fffbe8"); sg.addColorStop(0.7, "#ffe49a"); sg.addColorStop(1, "#ffc060");
    g.fillStyle = sg; g.beginPath(); g.arc(880, sy, 78, 0, Math.PI * 2); g.fill();
    g.restore();
  }
}

function mar(g, t, L) {
  const d = dia(t), x1 = orilla(L) + 20;
  // el mar al fondo, hasta el horizonte (de lejos), con el reflejo del Sol
  const fg = g.createLinearGradient(0, HOR, 0, L);
  fg.addColorStop(0, k.mezColor("#1b2c55", "#3d7fc0", d)); fg.addColorStop(1, k.mezColor("#0d1a36", "#2a6aa8", d));
  g.fillStyle = fg; g.fillRect(-400, HOR, 1900, Math.max(0, L - HOR + 2));
  if (d > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    const rg = g.createLinearGradient(780, 0, 980, 0);
    rg.addColorStop(0, "rgba(255,200,130,0)"); rg.addColorStop(0.5, `rgba(255,200,130,${0.4 * d})`); rg.addColorStop(1, "rgba(255,200,130,0)");
    g.fillStyle = rg; g.fillRect(780, HOR, 200, Math.max(0, L - HOR));
    const az = azar(9);
    for (let i = 0; i < 40; i++) { const y = HOR + 4 + Math.pow(az(), 1.6) * (L - HOR), w = 8 + az() * 26; g.fillStyle = `rgba(255,235,190,${0.35 * d * (0.5 + 0.5 * Math.sin(t * 4 + i))})`; g.fillRect(880 - w / 2 + (az() - 0.5) * 90, y, w, 1.5); }
    g.restore();
  }
  // el agua cortada: del nivel hacia abajo, hasta la orilla, transparente sobre el fondo
  g.save();
  g.beginPath(); g.moveTo(-400, L);
  for (let x = -400; x <= x1; x += 12) g.lineTo(x, L + 5 * Math.sin(x / 55 + t * 3.2) + 3 * Math.sin(x / 23 - t * 2.1));
  g.lineTo(x1, 2400); g.lineTo(-400, 2400); g.closePath();
  const wg = g.createLinearGradient(0, L, 0, 1900);
  wg.addColorStop(0, k.mezColor("#2a5a9e", "#3aa0d8", d)); wg.addColorStop(0.3, k.mezColor("#163a72", "#1f73b4", d)); wg.addColorStop(1, k.mezColor("#081a3a", "#0b3c74", d));
  g.fillStyle = wg; g.globalAlpha *= 0.92; g.fill();
  g.globalAlpha = 1; g.clip();
  g.globalCompositeOperation = "lighter"; g.globalAlpha = 0.12 + 0.12 * d;
  const off = (t * 40) % 640;
  g.drawImage(k.causticas, -400 - off, L, 1300, 1300); g.drawImage(k.causticas, 900 - off, L, 1300, 1300);
  g.restore();
  // la espuma de la superficie
  g.save(); g.strokeStyle = `rgba(235,245,255,${0.55 + 0.3 * d})`; g.lineWidth = 4; g.beginPath();
  for (let x = -400; x <= x1; x += 12) { const y = L + 5 * Math.sin(x / 55 + t * 3.2) + 3 * Math.sin(x / 23 - t * 2.1); if (x === -400) g.moveTo(x, y); else g.lineTo(x, y); }
  g.stroke(); g.restore();
}

function playa(g, t, L) {
  const d = dia(t);
  g.save();
  g.beginPath(); g.moveTo(SUELO[0][0], SUELO[0][1]); for (const p of SUELO) g.lineTo(p[0], p[1]); g.lineTo(1160, 2400); g.lineTo(-60, 2400); g.closePath();
  const sg = g.createLinearGradient(0, 1030, 0, 1900);
  sg.addColorStop(0, k.mezColor("#6f5a40", "#f0cf92", d)); sg.addColorStop(0.3, k.mezColor("#5a4732", "#deb070", d)); sg.addColorStop(1, k.mezColor("#2a2016", "#8a6034", d));
  g.fillStyle = sg; g.fill();
  g.clip();
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.3; g.drawImage(arena, -60, 1000, 1220, 1000);
  // la arena mojada, más oscura, por debajo de donde llegó el agua
  g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
  const alto = Math.min(L, t < Tmar ? L : ALTA);
  const mg = g.createLinearGradient(0, alto - 10, 0, alto + 40);
  mg.addColorStop(0, "rgba(40,28,15,0)"); mg.addColorStop(1, `rgba(40,28,15,${0.35})`);
  g.fillStyle = mg; g.fillRect(-60, alto - 10, 1220, 1400);
  // el borde de luz de arriba
  g.restore();
  g.save(); g.strokeStyle = `rgba(255,236,200,${0.25 + 0.45 * d})`; g.lineWidth = 3; g.beginPath(); g.moveTo(SUELO[0][0], SUELO[0][1]); for (const p of SUELO) g.lineTo(p[0], p[1]); g.stroke(); g.restore();
}

function rocas(g, t) {
  const d = dia(t);
  for (const [x, y, r, s] of ROCAS) {
    g.save(); g.translate(x, y); g.scale(1, 0.62);
    k.roca(g, 0, 0, r, 0.3 + s, s, -0.6, -1, 0);
    g.restore();
  }
}

// una marca en la arena: una raya de puntos y su etiqueta
function marca(g, y, texto, color, al) {
  if (al <= 0.01) return;
  const x0 = orilla(y);
  g.save(); g.globalAlpha *= al;
  g.setLineDash([16, 12]); g.strokeStyle = `rgba(${color},0.95)`; g.lineWidth = 5;
  g.beginPath(); g.moveTo(x0 - 320, y); g.lineTo(x0 + 220, y); g.stroke();
  g.setLineDash([]);
  g.restore();
  k.etiqueta(g, x0 - 300, y - 64, texto, color, al, 40);
}

// ---------------------------------------------------------------- los animales
function cangrejo(g, x, y, esc, t, anda) {
  g.save(); g.translate(x, y); g.scale(esc, esc);
  const p = Math.sin(t * 22) * anda;
  // las patas
  g.strokeStyle = "#a8341c"; g.lineWidth = 5; g.lineCap = "round";
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
    const bx = s * (10 + i * 7), ph = p * (i % 2 ? 1 : -1);
    g.beginPath(); g.moveTo(bx, -8); g.lineTo(s * (34 + i * 9), -22 + ph * 4); g.lineTo(s * (42 + i * 10), 4 + ph * 3); g.stroke();
  }
  // las pinzas
  for (const s of [-1, 1]) {
    g.strokeStyle = "#c2401f"; g.lineWidth = 7; g.beginPath(); g.moveTo(s * 22, -22); g.lineTo(s * 40, -46); g.stroke();
    const pg = g.createRadialGradient(s * 44 - 4, -58, 2, s * 46, -54, 18);
    pg.addColorStop(0, "#ff9a6a"); pg.addColorStop(1, "#b8361a");
    g.fillStyle = pg; g.beginPath(); g.ellipse(s * 46, -56, 16, 11, s * -0.6, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#7a2010"; g.beginPath(); g.moveTo(s * 54, -64); g.lineTo(s * 64, -72); g.lineTo(s * 58, -58); g.closePath(); g.fill();
  }
  // el cuerpo
  const cg = g.createRadialGradient(-8, -30, 4, 0, -20, 42);
  cg.addColorStop(0, "#ffad7a"); cg.addColorStop(0.5, "#e0532a"); cg.addColorStop(1, "#8e2a12");
  g.fillStyle = cg; g.beginPath(); g.ellipse(0, -20, 38, 24, 0, 0, Math.PI * 2); g.fill();
  // los ojos
  for (const s of [-1, 1]) {
    g.strokeStyle = "#b8361a"; g.lineWidth = 4; g.beginPath(); g.moveTo(s * 9, -38); g.lineTo(s * 12, -52); g.stroke();
    g.fillStyle = "#151515"; g.beginPath(); g.arc(s * 12, -54, 5, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#fff"; g.beginPath(); g.arc(s * 11, -56, 1.6, 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

function caracol(g, x, y, esc, giro) {
  if (esc <= 0.01) return;
  g.save(); g.translate(x, y); g.scale(esc, esc);
  // el cuerpo
  g.fillStyle = "#9c8a72"; g.beginPath(); g.ellipse(4, 2, 26, 7, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#8a7860"; g.lineWidth = 3; g.beginPath(); g.moveTo(24, -2); g.lineTo(32, -14); g.moveTo(22, -2); g.lineTo(26, -14); g.stroke();
  // la concha en espiral
  const sg = g.createRadialGradient(-6, -20, 2, 0, -14, 22);
  sg.addColorStop(0, "#ffe2a6"); sg.addColorStop(0.5, "#c9803a"); sg.addColorStop(1, "#6a3a16");
  g.fillStyle = sg; g.beginPath(); g.arc(0, -14, 20, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "rgba(80,40,14,0.85)"; g.lineWidth = 2.5; g.beginPath();
  for (let a = 0; a < 12; a += 0.15) { const r = 18 * (1 - a / 13), px = Math.cos(a + giro) * r, py = -14 + Math.sin(a + giro) * r; if (a === 0) g.moveTo(px, py); else g.lineTo(px, py); }
  g.stroke();
  g.restore();
}

function ave(g, x, y, esc, aleteo, posada) {
  g.save(); g.translate(x, y); g.scale(esc, esc);
  // las patas, cuando se posa
  if (posada > 0) {
    g.strokeStyle = "#e08a3a"; g.lineWidth = 3.5; g.globalAlpha *= posada;
    g.beginPath(); g.moveTo(-4, 8); g.lineTo(-8, 44); g.moveTo(6, 8); g.lineTo(8, 44); g.stroke();
    g.globalAlpha = 1;
  }
  // el cuerpo
  const bg = g.createLinearGradient(0, -30, 0, 20);
  bg.addColorStop(0, "#8b7d6e"); bg.addColorStop(0.55, "#e8e2d8"); bg.addColorStop(1, "#ffffff");
  g.fillStyle = bg; g.beginPath(); g.ellipse(0, 0, 40, 20, -0.1, 0, Math.PI * 2); g.fill();
  // la cola
  g.fillStyle = "#5e5348"; g.beginPath(); g.moveTo(-34, -6); g.lineTo(-62, -14); g.lineTo(-58, 2); g.closePath(); g.fill();
  // la cabeza y el pico
  g.fillStyle = "#9a8c7c"; g.beginPath(); g.arc(36, -18, 14, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(38, -12, 8, 0, Math.PI); g.fill();
  g.fillStyle = "#e07a2a"; g.beginPath(); g.moveTo(48, -20); g.lineTo(84, -14); g.lineTo(48, -13); g.closePath(); g.fill();
  g.fillStyle = "#111"; g.beginPath(); g.arc(40, -21, 3, 0, Math.PI * 2); g.fill();
  // el ala
  g.save(); g.translate(-4, -8); g.rotate(-aleteo);
  const wg = g.createLinearGradient(0, 0, -40, -40);
  wg.addColorStop(0, "#6e6256"); wg.addColorStop(1, "#3a322a");
  g.fillStyle = wg; g.beginPath(); g.moveTo(14, 0); g.quadraticCurveTo(-10, -50, -50, -36); g.quadraticCurveTo(-30, -6, -18, 4); g.closePath(); g.fill();
  g.restore();
  g.restore();
}

export function dibuja(g, t) {
  const L = agua(t), z = zoom(t), [fx, fy] = foco(t);
  g.save();
  g.translate(540, 960); g.scale(z, z); g.translate(-fx, -fy);
  cielo(g, t);
  mar(g, t, L);
  playa(g, t, L);
  rocas(g, t);
  // las marcas: la marea alta con Luna se queda; la de sin Luna llega con «mitad»
  const z1 = 1 - su(tr(t, Ty - 0.2, Ty + 0.3));
  marca(g, ALTA, "con Luna", "170,210,255", tr(t, Tmar - 0.1, Tmar + 0.25) * z1);
  marca(g, MEDIA, "sin Luna", "255,200,120", tr(t, Tmenos + 0.2, Tmenos + 0.55) * z1);
  // los animales
  if (t >= Tcan - 0.6) {
    const u = entra(tr(t, Tcan - 0.6, Tcan + 0.35)), w = su(tr(t, Tcan + 0.6, Tvai + 0.3)), x = mez(1000, 790, u) - 70 * w;
    cangrejo(g, x, suelo(x) + 4, 0.75, t, Math.max(1 - tr(t, Tcan + 0.2, Tcan + 0.4), Math.sin(Math.PI * w)));
  }
  [[692, 1176, 0], [733, 1168, 0.15], [770, 1158, 0.3]].forEach(([x, y, dt], i) => {
    caracol(g, x, y, 0.6 * entra(tr(t, Tcar - 0.1 + dt, Tcar + 0.25 + dt)), i);
  });
  if (t >= Tave - 0.7) {
    const u = tr(t, Tave - 0.7, Tave + 0.55), x = mez(1050, 860, entra(u)), y = mez(900, 1074, k.suave(u));
    const posada = tr(t, Tave + 0.35, Tave + 0.55);
    ave(g, x, y, 0.72, (1 - posada) * (0.5 + 0.7 * Math.sin(t * 18)), posada);
  }
  g.restore();
  // un velo suave arriba cuando el cielo de la mañana es claro, para que se lea el subtítulo
  const velo = 0.42 * dia(t);
  if (velo > 0.01) {
    const vg = g.createLinearGradient(0, 200, 0, 620);
    vg.addColorStop(0, `rgba(10,20,45,${velo})`); vg.addColorStop(0.6, `rgba(10,20,45,${velo * 0.8})`); vg.addColorStop(1, "rgba(10,20,45,0)");
    g.fillStyle = vg; g.fillRect(0, 200, 1080, 420);
  }
}

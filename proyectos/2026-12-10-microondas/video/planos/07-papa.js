// «Y por eso el centro queda frío: las ondas solo entran unos centímetros, y el resto se calienta de afuera hacia
//  adentro.»
// Una papa enorme, quieta en el centro, sobre fondo oscuro.
// - «Y por eso»: la papa entera, con su piel, gira despacio. «centro»: un corte de luz la cruza y se ve por dentro, en
//   colores de calor: el borde rojo, el centro azul. «frío»: el centro azul late una vez.
// - «las ondas solo entran»: llegan ondas cian por los lados, entran un poco y se apagan; una llave marca hasta dónde.
// - «de afuera hacia adentro»: el rojo avanza hacia el centro hasta cerrarse.
import * as k from "#kit";
import { v } from "#voz";
import { remate, velo, ONDA } from "../mundo.js";

export const desde = (v) => v.frase(10).inicio;
export const entrada = "corte";

const { suave: su, tramo: tr, mez, azar } = k;
const f10 = v.frase(10);
const T0 = f10.inicio, Tcen = f10.t("centro"), Tfrio = f10.t("frio"), Tond = f10.t("ondas"), Tent = f10.t("entran"), Tcm = f10.t("centimetros");
const Tres = f10.t("resto"), Tafu = f10.t("afuera"), Tade = f10.t("adentro"), Tfin = f10.fin;
export const momentos = { corte: Tcen - 0.05, frio: Tfrio, entran: Tent, avanza: Tres };

const CXp = 540, CYp = 940, RX = 450, RY = 370;
// los colores de calor: de frío (azul) a caliente (amarillo)
const MAPA = [[0, [27, 43, 143]], [0.35, [107, 47, 181]], [0.6, [224, 38, 43]], [0.8, [255, 138, 30]], [1, [255, 243, 160]]];
const calorColor = (T) => {
  T = Math.max(0, Math.min(1, T));
  for (let i = 1; i < MAPA.length; i++) if (T <= MAPA[i][0]) { const u = (T - MAPA[i - 1][0]) / (MAPA[i][0] - MAPA[i - 1][0]); return MAPA[i - 1][1].map((c, j) => Math.round(mez(c, MAPA[i][1][j], u))).join(","); }
  return MAPA[MAPA.length - 1][1].join(",");
};
// la forma de la papa: un óvalo con bultos
const forma = (a) => 1 + 0.03 * Math.sin(2 * a + 0.6) + 0.02 * Math.sin(3 * a + 2) + 0.008 * Math.sin(5 * a);
function camino(g, esc, gira = 0) {
  g.beginPath();
  for (let i = 0; i <= 120; i++) { const a = (i / 120) * 6.2832, r = forma(a + gira) * esc; const x = CXp + Math.cos(a) * RX * r, y = CYp + Math.sin(a) * RY * r; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.closePath();
}
const azP = azar(321);
const OJOS = Array.from({ length: 7 }, () => ({ a: azP() * 6.28, r: 0.3 + azP() * 0.55, s: 8 + azP() * 10 }));

// Hasta dónde ha llegado el calor (0: solo el borde; 1: hasta el centro).
const frente = (t) => mez(0.22, 1.45, su(tr(t, Tres - 0.1, Tade + 0.4)));

export function dibuja(g, t) {
  // el fondo
  const bg = g.createRadialGradient(540, 960, 100, 540, 960, 1300);
  bg.addColorStop(0, "#2a1f2e"); bg.addColorStop(1, "#07060a"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const corte = su(tr(t, Tcen - 0.1, Tcen + 0.3)), gira = 0.15 * t;
  // la sombra
  g.save(); g.fillStyle = "rgba(0,0,0,0.45)"; g.beginPath(); g.ellipse(CXp + 20, CYp + RY + 40, RX * 0.9, 50, 0, 0, 6.2832); g.fill(); g.restore();
  // por dentro: anillos de fuera hacia dentro, cada uno con su temperatura
  if (corte > 0) {
    const fr = frente(t);
    for (let i = 0; i <= 40; i++) {
      const rho = 1 - i / 40; // 1 en el borde, 0 en el centro
      const prof = 1 - rho; // lo que hay que entrar para llegar
      const T = 0.8 - 0.78 * su(Math.max(0, Math.min(1, (prof - fr * 0.5) / 0.22)));
      camino(g, 0.97 * Math.max(0.02, rho), gira);
      g.fillStyle = `rgb(${calorColor(T)})`; g.fill();
    }
    camino(g, 0.97, gira); g.save(); g.clip();
    g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.22; g.drawImage(k.manchas, CXp - RX * 1.2, CYp - RY * 1.3, RX * 2.4, RY * 2.6);
    g.restore();
    // el latido azul del centro en «frío»
    g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, CXp, CYp, 520, "90,140,255", 0.5 * k.pulso(t, Tfrio + 0.1, 0.18)); g.restore();
    // la piel, el borde
    camino(g, 1, gira); g.strokeStyle = "#8a5a2e"; g.lineWidth = 22; g.stroke();
    camino(g, 1.02, gira); g.strokeStyle = "rgba(60,35,15,0.8)"; g.lineWidth = 6; g.stroke();
  }
  // la papa entera, con piel, que se va con el corte
  if (corte < 1) {
    g.save(); g.globalAlpha *= 1 - corte;
    camino(g, 1, gira);
    const pg = g.createRadialGradient(CXp - 140, CYp - 120, 30, CXp, CYp, RX * 1.1);
    pg.addColorStop(0, "#e6bc7f"); pg.addColorStop(0.55, "#b98249"); pg.addColorStop(1, "#5e3a18");
    g.fillStyle = pg; g.fill();
    g.save(); g.clip(); g.globalCompositeOperation = "multiply"; g.globalAlpha *= 0.5; g.drawImage(k.manchas, CXp - RX * 1.3, CYp - RY * 1.3, RX * 2.6, RY * 2.6); g.restore();
    for (const o of OJOS) { const x = CXp + Math.cos(o.a + gira) * RX * o.r, y = CYp + Math.sin(o.a + gira) * RY * o.r; g.fillStyle = "rgba(70,40,15,0.65)"; g.beginPath(); g.ellipse(x, y, o.s, o.s * 0.6, o.a, 0, 6.2832); g.fill(); }
    g.restore();
  }
  // el corte de luz que la cruza
  const lu = tr(t, Tcen - 0.12, Tcen + 0.15);
  if (lu > 0 && lu < 1) { g.save(); g.globalCompositeOperation = "lighter"; const x = mez(CXp - RX - 80, CXp + RX + 80, lu); g.fillStyle = "rgba(255,255,255,0.9)"; g.fillRect(x - 5, CYp - RY - 60, 10, RY * 2 + 120); k.brillo(g, x, CYp, 500, "255,255,255", 0.6); g.restore(); }
  // las ondas que entran por los lados y se apagan enseguida
  ondasQueEntran(g, t);
  // la llave: hasta dónde entran
  const llave = su(tr(t, Tcm - 0.2, Tcm + 0.15)) * (1 - su(tr(t, Tres - 0.2, Tres + 0.2)));
  if (llave > 0) {
    g.save(); g.globalAlpha *= llave; g.strokeStyle = `rgb(${ONDA})`; g.lineWidth = 7; g.lineCap = "round";
    const y = CYp + 100, q = Math.sqrt(1 - Math.pow((y - CYp) / (RY * 0.97), 2));
    const x0 = CXp - RX * 0.97 * q, x1 = CXp - RX * 0.97 * 0.76 * q;
    g.beginPath(); g.moveTo(x0, y - 26); g.lineTo(x0, y + 26); g.moveTo(x1, y - 26); g.lineTo(x1, y + 26); g.stroke();
    g.lineWidth = 6; g.beginPath(); g.moveTo(x0 + 8, y); g.lineTo(x1 - 8, y); g.stroke();
    for (const [x, d] of [[x0 + 6, 1], [x1 - 6, -1]]) { g.beginPath(); g.moveTo(x + d * 18, y - 12); g.lineTo(x, y); g.lineTo(x + d * 18, y + 12); g.stroke(); }
    g.restore();
  }
  velo(g, 0.35);
  remate(g, t);
}

function ondasQueEntran(g, t) {
  const on = su(tr(t, Tond - 0.2, Tent)) * (1 - su(tr(t, Tafu, Tade + 0.3)));
  if (on <= 0) return;
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const lado = i % 2 ? 1 : -1, y = CYp - 200 + Math.floor(i / 2) * 200;
    const u = ((t * 0.9 + i * 0.37) % 1);
    // vienen de fuera, cruzan el borde y se apagan a poco de entrar
    const borde = CXp + lado * RX * Math.sqrt(Math.max(0, 1 - Math.pow((y - CYp) / RY, 2)));
    const lejos = CXp + lado * 620, dentro = borde - lado * RX * 0.4;
    const xh = mez(lejos, dentro, u), apaga = 1 - su(tr(Math.abs(xh - borde) * Math.sign((borde - xh) * lado), 0, RX * 0.38));
    const al = on * apaga * Math.min(1, u * 5);
    if (al <= 0.01) continue;
    for (const [w, c] of [[36, `rgba(${ONDA},${0.22 * al})`], [12, `rgba(${ONDA},${0.85 * al})`], [4, `rgba(235,255,255,${al})`]]) {
      g.strokeStyle = c; g.lineWidth = w; g.beginPath();
      for (let j = 0; j <= 22; j++) { const x = xh + lado * j * 14, yy = y + Math.sin(j * 0.8 - t * 22) * 18 * Math.min(1, j / 4); j ? g.lineTo(x, yy) : g.moveTo(x, yy); }
      g.stroke();
    }
    k.brillo(g, xh, y, 130, ONDA, al);
  }
  g.restore();
}

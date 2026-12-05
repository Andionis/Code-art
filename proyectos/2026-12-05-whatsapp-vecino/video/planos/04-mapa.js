// «Y Meta, la dueña de WhatsApp, tiene sus centros de datos en Estados Unidos, Europa y Asia: ninguno en
// Latinoamérica. Así que tu mensaje puede irse miles de kilómetros, y…»
// Otro sitio: el mapa del mundo, plano, de noche (continentes de verdad: Natural Earth, dominio público). Corte en «Y».
// - «Estados Unidos», «Europa», «Asia»: los centros de datos de Meta se encienden donde la voz los nombra; la cámara
//   se aleja para que quepan todos.
// - «ninguno»: la cámara baja a Latinoamérica, que se tiñe de rojo y vacía; «Latinoamérica»: un «0».
// - «Así que tu mensaje»: tu casa, un puntito verde; la burbuja sube en arco hasta un centro de datos de Estados
//   Unidos y vuelve, con los kilómetros corriendo. Corte en «volver» (a la calle).
import * as k from "#kit";
import { v } from "#voz";
import { readFileSync } from "node:fs";
import { burbuja, VERDE } from "#piezas/burbuja-chat.js";
import { camino2D, aPantalla, vista, sinVista, velo } from "../mundo.js";

const f6 = v.frase(6), f7 = v.frase(7);
export const desde = (vz) => vz.frase(6).inicio;
const { suave: su, tramo: tr, mez, pulso } = k;
const T6 = f6.inicio, Teeuu = f6.t("estados"), Teur = f6.t("europa"), Tasia = f6.t("asia"), Tnin = f6.t("ninguno"), Tlat = f6.t("latinoamerica");
const T7 = f7.inicio, Tmil = f7.t("miles"), Tvol = f7.t("volver");

// el mapa: 12 px por grado
const S = 12, W = 360 * S, H = 180 * S;
const XY = (lon, lat) => [(lon + 180) * S, (90 - lat) * S];
const TIERRA = JSON.parse(readFileSync(new URL("../tierra.json", import.meta.url), "utf8"));
// los polígonos que cruzan la línea de cambio de fecha se desenrollan y se dibujan dos veces (salvo la Antártida)
const POLS = [];
for (const pol of TIERRA) {
  const salta = pol.some((p, i) => i && Math.abs(p[0] - pol[i - 1][0]) > 180), ant = pol.some((p) => p[1] < -60);
  if (!salta || ant) { POLS.push(pol); continue; }
  let off = 0; const u = pol.map(([lo, la], i) => { if (i) { const d = lo + off - (pol[i - 1][0] + off); if (d > 180) off -= 360; else if (d < -180) off += 360; } return [lo + off, la]; });
  const mx = Math.max(...u.map((p) => p[0])), mn = Math.min(...u.map((p) => p[0]));
  POLS.push(u); if (mx > 180) POLS.push(u.map(([lo, la]) => [lo - 360, la])); if (mn < -180) POLS.push(u.map(([lo, la]) => [lo + 360, la]));
}
function tierra(g) { g.beginPath(); for (const pol of POLS) { pol.forEach(([lo, la], i) => { const [x, y] = XY(lo, la); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); } }
// la frontera de Latinoamérica (aprox.: el río Bravo y el estrecho de Florida)
const LATAM = [[-125, 32.6], [-117.1, 32.5], [-114.7, 32.7], [-111, 31.3], [-108.2, 31.3], [-108.2, 31.8], [-106.5, 31.8], [-104.5, 29.6], [-103, 29], [-101.4, 29.8], [-99.5, 27.5], [-97.1, 25.9], [-90, 24.6], [-80, 24.2], [-60, 24], [-25, 24], [-25, -60], [-125, -60]];

const MAPA = k.lienzo(W, H), ROJO = k.lienzo(W, H);
{
  const g = MAPA.getContext("2d");
  g.fillStyle = "#0a1632"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "rgba(110,150,230,0.12)"; g.lineWidth = 2;
  for (let lo = -180; lo <= 180; lo += 15) { g.beginPath(); g.moveTo((lo + 180) * S, 0); g.lineTo((lo + 180) * S, H); g.stroke(); }
  for (let la = -75; la <= 75; la += 15) { g.beginPath(); g.moveTo(0, (90 - la) * S); g.lineTo(W, (90 - la) * S); g.stroke(); }
  tierra(g); g.fillStyle = "#243a66"; g.fill("evenodd");
  tierra(g); g.strokeStyle = "rgba(150,190,255,0.55)"; g.lineWidth = 3; g.stroke();
  k.fijar(MAPA);
  const r = ROJO.getContext("2d");
  r.beginPath(); LATAM.forEach(([lo, la], i) => { const [x, y] = XY(lo, la); i ? r.lineTo(x, y) : r.moveTo(x, y); }); r.closePath(); r.clip();
  tierra(r); r.fillStyle = "#b8344a"; r.fill("evenodd"); r.strokeStyle = "rgba(255,140,150,0.9)"; r.lineWidth = 4; r.stroke();
  k.fijar(ROJO);
}

// los centros de datos de Meta (lon, lat) y cuándo se encienden
const EEUU = [[-120.8, 44.3], [-106.7, 34.8], [-112, 40.3], [-111.8, 33.4], [-97.3, 32.9], [-97.3, 31.1], [-96, 41.1], [-93.5, 41.6], [-94.6, 39.1], [-88.8, 41.9], [-82.8, 40.1], [-77.4, 37.5], [-81.9, 35.3], [-86.6, 34.7], [-86.4, 36.4], [-83.8, 33.6], [-85.7, 38.3], [-91.7, 32.4], [-93.1, 44.7]];
const EUR = [[22.1, 65.6], [-6.4, 53.4], [10.4, 55.4]], ASIA = [[103.8, 1.35]];
const CENTROS = [
  ...EEUU.map((p, i) => ({ p, t0: Teeuu - 0.1 + (i / EEUU.length) * 0.5 })),
  ...EUR.map((p, i) => ({ p, t0: Teur - 0.05 + i * 0.12 })),
  ...ASIA.map((p) => ({ p, t0: Tasia })),
];
const CASA = [-74.1, 4.7], DESTINO = [-97.3, 32.9]; // tu casa (Bogotá, de ejemplo) y un centro de Texas
// la distancia de ida y vuelta, de verdad, redondeada
const RAD = Math.PI / 180;
const ida = 6371 * Math.acos(Math.sin(CASA[1] * RAD) * Math.sin(DESTINO[1] * RAD) + Math.cos(CASA[1] * RAD) * Math.cos(DESTINO[1] * RAD) * Math.cos((CASA[0] - DESTINO[0]) * RAD));
const KM = Math.round((2 * ida) / 100) * 100;

// la cámara, en px del mapa
const C = (lon, lat, Z) => [Z, ...XY(lon, lat)];
const cam = camino2D([
  [T6, C(-78, 22, 0.95)], [Teeuu - 0.3, C(-72, 30, 0.62)], [Tasia + 0.15, C(-5, 38, 0.35)], [Tnin - 0.15, C(-5, 38, 0.345)],
  [Tnin + 0.45, C(-72, 2, 0.88)], [T7 - 0.1, C(-72, 0, 0.9)], [T7 + 0.6, C(-86, 19, 1.2)], [Tvol, C(-86, 18, 1.24)],
]);

// el viaje: ida (por arriba) y vuelta (un poco por debajo)
const Ts = T7 + 0.5, Tlle = Tmil + 0.05, Tre = Tvol - 0.12;
function arco(u, vuelta) {
  const A = XY(...(vuelta ? DESTINO : CASA)), B = XY(...(vuelta ? CASA : DESTINO));
  const M = [(A[0] + B[0]) / 2 + (vuelta ? 90 : -170), (A[1] + B[1]) / 2 + (vuelta ? 60 : -120)];
  return [(1 - u) ** 2 * A[0] + 2 * u * (1 - u) * M[0] + u * u * B[0], (1 - u) ** 2 * A[1] + 2 * u * (1 - u) * M[1] + u * u * B[1]];
}
const uIda = (t) => su(tr(t, Ts, Tlle)), uVuelta = (t) => su(tr(t, Tlle + 0.15, Tre));

function servidor(g, x, y, s, al, color = "90,170,255") {
  if (al <= 0.01) return;
  g.save(); g.globalAlpha *= al;
  k.brillo(g, x, y, s * 4, color, 0.7);
  g.fillStyle = "#0e1a30"; k.redondo(g, x - s / 2, y - s * 0.6, s, s * 1.2, s * 0.18); g.fill();
  g.strokeStyle = `rgb(${color})`; g.lineWidth = Math.max(2, s * 0.08); k.redondo(g, x - s / 2, y - s * 0.6, s, s * 1.2, s * 0.18); g.stroke();
  for (let i = 0; i < 3; i++) { const yy = y - s * 0.35 + i * s * 0.35; g.fillStyle = `rgb(${color})`; g.fillRect(x - s * 0.3, yy - s * 0.05, s * 0.38, s * 0.1); g.fillStyle = "#7dffa0"; g.fillRect(x + s * 0.18, yy - s * 0.06, s * 0.12, s * 0.12); }
  g.restore();
}

export const momentos = { eeuu: Teeuu, europa: Teur, asia: Tasia, ninguno: Tnin + 0.05, cero: Tlat, sale: Ts, llega: Tlle, vuelve: Tlle + 0.15 };

export function dibuja(g, t) {
  const c = cam(t), Z = c[0];
  g.fillStyle = "#0a1632"; g.fillRect(0, 0, 1080, 1920);
  vista(g, ...c);
  g.drawImage(MAPA, 0, 0);
  // Latinoamérica, en rojo y vacía
  const roja = su(tr(t, Tnin - 0.05, Tnin + 0.35)) * (1 - 0.55 * su(tr(t, T7, T7 + 0.5)));
  if (roja > 0) { g.globalAlpha = roja * (0.75 + 0.25 * Math.sin(t * 6)); g.drawImage(ROJO, 0, 0); g.globalAlpha = 1; }
  sinVista(g);
  // los centros de datos
  const s = Math.max(30, Math.min(54, 70 * Z));
  for (const { p, t0 } of CENTROS) {
    const a = k.entra(tr(t, t0, t0 + 0.25)); if (a <= 0) continue;
    const [x, y] = aPantalla(c, ...XY(...p)), pop = 1 + 0.6 * pulso(t, t0 + 0.12, 0.1);
    const destino = p === DESTINO || (p[0] === DESTINO[0] && p[1] === DESTINO[1]);
    const brilla = destino ? pulso(t, Tlle, 0.25) : 0;
    servidor(g, x, y, s * pop * a * (1 + 0.5 * brilla), a, brilla > 0.05 ? k.mezRgb("90,170,255", VERDE, brilla) : "90,170,255");
  }
  // el cero
  const cero = k.entra(tr(t, Tlat - 0.1, Tlat + 0.25)) * (1 - su(tr(t, T7, T7 + 0.4)));
  if (cero > 0) { const [x, y] = aPantalla(c, ...XY(-60, -14)); k.pastilla(g, x, y, "0", "centros de datos", "255,130,140", cero, 120); }
  // tu casa y el viaje
  const casa = k.entra(tr(t, T7 + 0.1, T7 + 0.45));
  if (casa > 0) {
    const [x, y] = aPantalla(c, ...XY(...CASA));
    k.brillo(g, x, y, 160, VERDE, 0.8 * casa);
    g.fillStyle = `rgba(${VERDE},${casa})`; g.beginPath(); g.arc(x, y, 14, 0, 6.2832); g.fill();
    g.strokeStyle = `rgba(255,255,255,${casa})`; g.lineWidth = 4; g.stroke();
    k.etiqueta(g, x + 30, y + 20, "tu casa", VERDE, casa, 48);
    const ui = uIda(t), uv = uVuelta(t);
    // los trazos ya recorridos
    g.save(); g.lineCap = "round"; g.shadowColor = `rgba(${VERDE},0.9)`; g.shadowBlur = 18;
    for (const [u, vu] of [[ui, false], [uv, true]]) {
      if (u <= 0) continue;
      g.strokeStyle = `rgba(${VERDE},0.95)`; g.lineWidth = 7; g.beginPath();
      for (let i = 0; i <= 40; i++) { const q = arco((u * i) / 40, vu), P = aPantalla(c, q[0], q[1]); i ? g.lineTo(P[0], P[1]) : g.moveTo(P[0], P[1]); }
      g.stroke();
    }
    g.restore();
    // la burbuja en la punta
    if (t > Ts - 0.1 && t < Tre + 0.1) {
      const vu = t > Tlle + 0.07, q = arco(vu ? uv : ui, vu), P = aPantalla(c, q[0], q[1]);
      burbuja(g, P[0], P[1] - 50, 230, { brillo: 1.2, al: k.entra(tr(t, Ts - 0.1, Ts + 0.15)), giro: 0.08 * Math.sin(t * 4) });
    }
    // los kilómetros
    const km = KM * (0.5 * ui + 0.5 * uv), al = k.entra(tr(t, Ts, Ts + 0.3));
    if (al > 0) { k.pastilla(g, 540, 1560, k.fmt(Math.round(km / 10) * 10), "km", VERDE, al, 120); k.etiqueta(g, 540 - 165, 1665, "ida y vuelta", "255,255,255", al * su(tr(t, Tlle + 0.15, Tlle + 0.5)), 48); }
  }
  velo(g, 0.5);
}

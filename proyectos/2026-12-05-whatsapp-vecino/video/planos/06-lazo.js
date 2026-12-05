// «Para cruzar la calle, tu mensaje se va de viaje.»
// Otro sitio: la Tierra desde el espacio (continentes de verdad: Natural Earth). Corte en «Para».
// - Fotograma 0: muy cerca, un puntito verde (tu casa y la de al lado, «3 m»).
// - La cámara se aleja y del puntito sale un lazo de luz enorme: sube hasta Estados Unidos y vuelve al mismo puntito.
// - «viaje»: el lazo se cierra y el puntito late. Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { readFileSync } from "node:fs";
import { burbuja, VERDE } from "#piezas/burbuja-chat.js";
import { velo } from "../mundo.js";

const f9 = v.frase(9);
export const desde = (vz) => vz.frase(9).inicio;
const { suave: su, tramo: tr, mez, claves, pulso } = k;
const T9 = f9.inicio, Tcal = f9.t("calle"), Tvia = f9.t("viaje"), Tfin = v.frase(10).inicio;
export const momentos = { sube: T9 + 0.3, arriba: mez(T9 + 0.3, Tvia, 0.5), cierra: Tvia };

const TIERRA = JSON.parse(readFileSync(new URL("../tierra.json", import.meta.url), "utf8"));
const RAD = Math.PI / 180;
const vec = (lon, lat) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
const CASA = vec(-74.1, 4.7), LEJOS = vec(-97.3, 32.9);

const LON = claves([[T9, -74.1], [Tvia, -62], [Tfin, -62]]), LAT = claves([[T9, 4.7], [Tvia, 2], [Tfin, 2]]);
const RR = claves([[T9, Math.log(5200)], [Tcal + 0.2, Math.log(900)], [Tvia, Math.log(380)], [Tfin, Math.log(372)]]);
const CY = claves([[T9, 960], [Tvia, 1230], [Tfin, 1230]]);
function vista(t) {
  const lon = LON(t) * RAD, lat = LAT(t) * RAD, cl = Math.cos(lon), sl = Math.sin(lon), ca = Math.cos(lat), sa = Math.sin(lat);
  return { R: Math.exp(RR(t)), cx: 540, cy: CY(t), rot: (p) => { const x = p[0] * cl - p[2] * sl, z0 = p[0] * sl + p[2] * cl; return [x, p[1] * ca - z0 * sa, p[1] * sa + z0 * ca]; } };
}
const pant = (V, p, r = 1) => { const q = V.rot(p); return [V.cx + q[0] * V.R * r, V.cy - q[1] * V.R * r, q[2]]; };
const slerp = (a, b, u) => { const d = Math.acos(Math.max(-1, Math.min(1, k.pto(a, b)))), s = Math.sin(d) || 1; return k.sum(k.por(a, Math.sin((1 - u) * d) / s), k.por(b, Math.sin(u * d) / s)); };
// el lazo: ida bien alta, vuelta un poco más baja; s de 0 a 1 recorre todo
const N = k.uni(k.cruz(CASA, LEJOS));
const lado = (a, b, u, sg, alto) => { const p = k.uni(k.sum(slerp(a, b, u), k.por(N, sg * 0.32 * Math.sin(Math.PI * u)))); return [p, 1 + alto * Math.sin(Math.PI * u)]; };
const lazo = (s) => s < 0.5 ? lado(CASA, LEJOS, s * 2, 1, 0.9) : lado(LEJOS, CASA, s * 2 - 1, 1, 0.25);

const estr = k.cielo(7171, 900, [0, 0, 0], 600, 40), camE = k.mira([0, 0, 0], [0, 0, -1]);

export function dibuja(g, t) {
  k.fondo(g, camE); k.estrellas(g, camE, null, estr, 0.8);
  const V = vista(t), R = V.R;
  k.brillo(g, V.cx, V.cy, R * 2.9, "90,160,255", 0.45);
  const og = g.createRadialGradient(V.cx - R * 0.35, V.cy - R * 0.4, R * 0.05, V.cx, V.cy, R);
  og.addColorStop(0, "#3f8fd8"); og.addColorStop(0.55, "#16508f"); og.addColorStop(1, "#0a2350");
  g.fillStyle = og; g.beginPath(); g.arc(V.cx, V.cy, R, 0, 6.2832); g.fill();
  g.save(); g.beginPath(); g.arc(V.cx, V.cy, R, 0, 6.2832); g.clip();
  g.fillStyle = "#4f8f4a"; g.beginPath();
  for (const ring of TIERRA) {
    let vis = false; const P = ring.map(([lo, la]) => { const p = pant(V, vec(lo, la)); if (p[2] > 0) vis = true; return p; });
    if (!vis) continue; g.moveTo(P[0][0], P[0][1]); for (const p of P) g.lineTo(p[0], p[1]); g.closePath();
  }
  g.fill();
  const sg = g.createRadialGradient(V.cx - R * 0.4, V.cy - R * 0.45, R * 0.1, V.cx, V.cy, R * 1.05);
  sg.addColorStop(0, "rgba(255,255,255,0.14)"); sg.addColorStop(0.6, "rgba(0,0,0,0)"); sg.addColorStop(1, "rgba(0,5,25,0.6)");
  g.fillStyle = sg; g.fillRect(V.cx - R, V.cy - R, 2 * R, 2 * R);
  g.restore();
  g.save(); g.globalCompositeOperation = "lighter";
  const ag = g.createRadialGradient(V.cx, V.cy, R * 0.96, V.cx, V.cy, R * 1.06);
  ag.addColorStop(0, "rgba(120,190,255,0)"); ag.addColorStop(0.5, "rgba(120,190,255,0.5)"); ag.addColorStop(1, "rgba(120,190,255,0)");
  g.fillStyle = ag; g.beginPath(); g.arc(V.cx, V.cy, R * 1.06, 0, 6.2832); g.fill(); g.restore();
  // el puntito: tu casa y la de al lado
  const P = pant(V, CASA), late = 1 + 0.8 * pulso(t, Tvia + 0.05, 0.15);
  k.brillo(g, P[0], P[1], 120 * late, VERDE, 0.9);
  g.fillStyle = `rgb(${VERDE})`; g.beginPath(); g.arc(P[0], P[1], 11 * late, 0, 6.2832); g.fill();
  g.strokeStyle = "#fff"; g.lineWidth = 4; g.stroke();
  const a3 = 1 - su(tr(t, Tcal, Tcal + 0.4));
  k.etiqueta(g, P[0] + 28, P[1] + 18, "3 m", "255,255,255", a3, 52);
  // el lazo
  const u = su(tr(t, T9 + 0.45, Tvia));
  if (u > 0) {
    g.save(); g.lineCap = "round"; g.lineJoin = "round"; g.shadowColor = `rgba(${VERDE},0.95)`; g.shadowBlur = 24;
    g.strokeStyle = `rgba(${VERDE},0.95)`; g.lineWidth = 8; g.beginPath();
    for (let i = 0; i <= 120; i++) { const [p, r] = lazo((u * i) / 120), Q = pant(V, p, r); i ? g.lineTo(Q[0], Q[1]) : g.moveTo(Q[0], Q[1]); }
    g.stroke(); g.restore();
    if (u < 1) { const [p, r] = lazo(u), Q = pant(V, p, r); burbuja(g, Q[0], Q[1] - 40, 190, { brillo: 1.2, giro: 0.08 * Math.sin(t * 4) }); }
  }
  velo(g, 0.45);
}

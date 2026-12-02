// «Hay casi 600 cables así, y juntos le darían más de 30 vueltas a la Tierra. Por ahí pasa casi todo lo que viaja
// entre continentes: más del 99 %. Y la luz va tan rápido que cruza el océano en menos de una décima de segundo.»
// Otro sitio: la Tierra desde el espacio (continentes de verdad: Natural Earth, dominio público, por world-atlas).
// - «Hay casi 600 cables»: los cables se encienden uno tras otro cruzando los océanos (dibujo de rutas, no exactas).
// - «juntos le darían más de 30 vueltas»: una línea de luz se enrolla alrededor de la Tierra, con su cuenta «×30».
// - «Por ahí pasa casi todo»: por los cables corre la luz; «99 %», en grande; un satélite, con un hilillo.
// - «Y la luz va tan rápido»: la cámara baja sobre el Atlántico; «cruza»: un pulso va de Nueva York a Europa de un
//   latigazo; «décima»: «0,05 s». Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { readFileSync } from "node:fs";
import { marcaDeAgua } from "#piezas/marca-agua.js";
import { velo, satelite, VERDE } from "../mundo.js";

const f6 = v.frase(6), f7 = v.frase(7), f8 = v.frase(8);
export const desde = (vz) => vz.frase(6).inicio;
const { suave: su, tramo: tr, mez, claves, azar, pulso } = k;
const T6 = f6.inicio, Tcab = f6.t("cables"), Tjun = f6.t("juntos"), Tvue = f6.t("vueltas"), Ttie = f6.t("tierra");
const T7 = f7.inicio, Ttodo = f7.t("todo"), T99 = f7.t("99"), T8 = f8.inicio, Tcru = f8.t("cruza"), Tdec = f8.t("decima"), Tcorte = v.frase(9).inicio;

const TIERRA = JSON.parse(readFileSync(new URL("../tierra.json", import.meta.url), "utf8"));
const RAD = Math.PI / 180;
const vec = (lon, lat) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

// la cámara: el centro de la vista (lon, lat), el radio en pantalla y dónde está el centro
const LON = claves([[T6, -38], [T7, -48], [T8 + 0.1, -50], [Tcru - 0.2, -40], [Tcorte, -39]]);
const LAT = claves([[T6, 18], [T7, 22], [T8 + 0.1, 22], [Tcru - 0.2, 47], [Tcorte, 47]]);
const RR = claves([[T6, 520], [Tjun, 470], [Ttie + 0.4, 430], [T7 + 0.3, 440], [T8 + 0.1, 450], [Tcru - 0.2, 820], [Tcorte, 840]].map(([a, b]) => [a, Math.log(b)]));
const CYc = claves([[T6, 1010], [T8 + 0.1, 1010], [Tcru - 0.2, 1080], [Tcorte, 1080]]);
function vista(t) {
  const lon = LON(t) * RAD, lat = LAT(t) * RAD;
  const cl = Math.cos(lon), sl = Math.sin(lon), ca = Math.cos(lat), sa = Math.sin(lat);
  return { R: Math.exp(RR(t)), cx: 540, cy: CYc(t),
    // gira para que (lon, lat) quede de frente: z hacia la cámara
    rot: (p) => { const x = p[0] * cl - p[2] * sl, z0 = p[0] * sl + p[2] * cl; const y = p[1] * ca - z0 * sa, z = p[1] * sa + z0 * ca; return [x, y, z]; } };
}
// a pantalla; lo de detrás, pegado al borde
function apantalla(V, p, r = 1) { const q = V.rot(p); let x = q[0], y = q[1]; if (q[2] < 0) { const l = Math.hypot(x, y) || 1; x /= l; y /= l; } return [V.cx + x * V.R * r, V.cy - y * V.R * r, q[2]]; }

// los cables: rutas entre ciudades de la costa (lon, lat)
const C = { ny: [-74, 40.7], bude: [-4.5, 50.8], irl: [-9.5, 53.3], vir: [-76, 36.8], bil: [-2.9, 43.4], hal: [-63.6, 44.6], mia: [-80.2, 25.8], for: [-38.5, -3.7], sines: [-8.9, 37.9], rio: [-43.2, -22.9], bsas: [-58.4, -34.6], cun: [-86.8, 21.2], pr: [-66, 18.4], pan: [-79.5, 9], bar: [-74.8, 11], ver: [-96, 19.2], chi: [-71.6, -33], lua: [13.2, -8.8], lag: [3.4, 6.5], dak: [-17.4, 14.7], cap: [18.4, -33.9], mar: [5.4, 43.3], ale: [29.9, 31.2], dji: [43.1, 11.6], mum: [72.8, 19], sin: [103.8, 1.3], tok: [139.7, 35.7], la: [-118.2, 34], haw: [-158, 21.3], syd: [151.2, -33.9], mom: [39.7, -4], isl: [-21.9, 64.1], val: [-0.4, 39.5], lis: [-9.1, 38.7], ber: [-64.8, 32.3], gua: [-61.5, 16.2] };
const RUTAS = [["ny", "bude"], ["ny", "irl"], ["vir", "bil"], ["hal", "irl"], ["mia", "for"], ["for", "sines"], ["for", "lua"], ["rio", "bsas"], ["mia", "cun"], ["mia", "pr"], ["pan", "bar"], ["ver", "mia"], ["chi", "pan"], ["rio", "lua"], ["lag", "lis"], ["dak", "lis"], ["cap", "lag"], ["mar", "ale"], ["ale", "dji"], ["dji", "mum"], ["mum", "sin"], ["sin", "tok"], ["tok", "la"], ["haw", "la"], ["haw", "syd"], ["syd", "sin"], ["mom", "dji"], ["mom", "cap"], ["isl", "irl"], ["hal", "isl"], ["val", "mar"], ["ny", "ber"], ["pr", "gua"], ["gua", "for"], ["dak", "for"], ["bude", "lis"], ["bar", "pr"], ["vir", "lis"], ["ny", "lis"], ["mia", "ber"]];
const slerp = (a, b, u) => { const d = Math.acos(Math.max(-1, Math.min(1, k.pto(a, b)))), s = Math.sin(d) || 1; return k.sum(k.por(a, Math.sin((1 - u) * d) / s), k.por(b, Math.sin(u * d) / s)); };
const CABLES = RUTAS.map(([a, b]) => { const A = vec(...C[a]), B = vec(...C[b]); return Array.from({ length: 41 }, (_, i) => slerp(A, B, i / 40)); });
const azC = azar(4242);
const ENCIENDE = CABLES.map((_, i) => mez(T6 + 0.05, Tcab + 0.2, Math.pow(i / CABLES.length, 0.8)) + azC() * 0.1);
const PRINCIPAL = 0; // Nueva York – Bude: el del pulso

function trazo(g, V, pts, u, color, ancho, al) {
  const n = Math.max(1, Math.floor(u * (pts.length - 1)));
  g.strokeStyle = `rgba(${color},${al})`; g.lineWidth = ancho;
  let dentro = false;
  for (let i = 0; i <= n; i++) {
    const P = apantalla(V, pts[i], 1.004);
    if (P[2] < 0) { if (dentro) g.stroke(); dentro = false; continue; }
    if (!dentro) { g.beginPath(); g.moveTo(P[0], P[1]); dentro = true; } else g.lineTo(P[0], P[1]);
  }
  if (dentro) g.stroke();
}

// la espiral de las 30 vueltas
const ESPIRAL = Array.from({ length: 2400 }, (_, i) => { const s = i / 2399; return vec(s * 30 * 360, -62 + 124 * s); });
const Tesp0 = Tjun + 0.3, Tesp1 = Ttie + 0.1;

const cielo = k.cielo(9191, 900, [0, 0, 0], 600, 40);
const camEsp = k.mira([0, 0, 0], [0, 0, -1]);

export const momentos = { cables: Tcab, vueltas: Tvue, noventa: T99, cruza: Tcru, decima: Tdec };

export function dibuja(g, t) {
  k.fondo(g, camEsp); k.estrellas(g, camEsp, null, cielo, 0.8);
  const V = vista(t), R = V.R;
  // el aire y el mar
  k.brillo(g, V.cx, V.cy, R * 2.9, "90,160,255", 0.45);
  const og = g.createRadialGradient(V.cx - R * 0.35, V.cy - R * 0.4, R * 0.05, V.cx, V.cy, R);
  og.addColorStop(0, "#3f8fd8"); og.addColorStop(0.55, "#16508f"); og.addColorStop(1, "#0a2350");
  g.fillStyle = og; g.beginPath(); g.arc(V.cx, V.cy, R, 0, 6.2832); g.fill();
  g.save(); g.beginPath(); g.arc(V.cx, V.cy, R, 0, 6.2832); g.clip();
  // los continentes
  const lg = g.createLinearGradient(V.cx - R, V.cy - R, V.cx + R, V.cy + R);
  lg.addColorStop(0, "#7fbf5a"); lg.addColorStop(0.5, "#4f8f3a"); lg.addColorStop(1, "#8a7a4a");
  g.fillStyle = lg; g.beginPath();
  for (const ring of TIERRA) {
    let vis = false; const P = ring.map(([lo, la]) => { const p = apantalla(V, vec(lo, la)); if (p[2] > 0) vis = true; return p; });
    if (!vis) continue;
    g.moveTo(P[0][0], P[0][1]); for (const p of P) g.lineTo(p[0], p[1]); g.closePath();
  }
  g.fill();
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.35; g.drawImage(k.manchas, V.cx - R, V.cy - R, 2 * R, 2 * R); g.restore();
  // volumen: luz arriba a la izquierda, sombra abajo a la derecha
  const sg = g.createRadialGradient(V.cx - R * 0.4, V.cy - R * 0.45, R * 0.1, V.cx, V.cy, R * 1.05);
  sg.addColorStop(0, "rgba(255,255,255,0.14)"); sg.addColorStop(0.6, "rgba(0,0,0,0)"); sg.addColorStop(1, "rgba(0,5,25,0.6)");
  g.fillStyle = sg; g.fillRect(V.cx - R, V.cy - R, 2 * R, 2 * R);
  // los cables: se encienden uno tras otro
  g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  const apaga = 0.55 * su(tr(t, Tesp0 - 0.2, Tesp0 + 0.3)) * (1 - su(tr(t, Ttie + 0.3, T7 + 0.4)));
  const anchoC = Math.max(2.5, R / 130);
  CABLES.forEach((pts, i) => {
    const u = k.entra(tr(t, ENCIENDE[i], ENCIENDE[i] + 0.55)); if (u <= 0) return;
    const al = (1 - apaga) * (i === PRINCIPAL ? 1 : 1 - 0.7 * su(tr(t, T8 + 0.2, Tcru - 0.3)));
    trazo(g, V, pts, u, "120,230,255", anchoC * 3, 0.18 * al);
    trazo(g, V, pts, u, "200,250,255", anchoC, 0.9 * al);
  });
  // la luz que corre por los cables (casi todo lo que viaja)
  const corre = su(tr(t, T7, Ttodo));
  if (corre > 0) CABLES.forEach((pts, i) => {
    for (let j = 0; j < 2; j++) {
      const s = ((t * 0.55 + i * 0.37 + j * 0.5) % 1), idx = Math.floor(s * 40);
      const P = apantalla(V, pts[idx], 1.004); if (P[2] < 0.05) continue;
      k.brillo(g, P[0], P[1], R * 0.16, VERDE, 0.8 * corre * (1 - su(tr(t, T8 + 0.2, Tcru - 0.3))));
    }
  });
  // la espiral: 30 vueltas, se enrolla y luego se apaga
  const ue = su(tr(t, Tesp0, Tesp1)), ae = 1 - su(tr(t, Ttie + 0.35, T7 + 0.3));
  if (ue > 0 && ae > 0) trazo(g, V, ESPIRAL, ue, "255,214,120", Math.max(2, R / 160), 0.95 * ae);
  // el pulso que cruza el Atlántico: uno en «cruza» y luego más, uno tras otro (otros mensajes); paran antes del corte
  for (let n = 0; n < 6; n++) {
    const t0 = Tcru + n * 0.5; if (t0 > Tcorte - 0.75) break;
    const up = k.entra(tr(t, t0, t0 + 0.3)), fade = 1 - su(tr(t, t0 + 0.3, t0 + 0.7));
    if (up <= 0 || fade <= 0) continue;
    const pts = CABLES[PRINCIPAL];
    trazo(g, V, pts, up, VERDE, anchoC * 2.2, 0.9 * fade);
    const P = apantalla(V, pts[Math.min(40, Math.round(up * 40))], 1.004);
    k.brillo(g, P[0], P[1], R * 0.3 * (1 + 0.6 * pulso(t, t0 + 0.3, 0.12)), VERDE, fade);
    if (n === 0) { const A = apantalla(V, pts[0], 1.004); k.brillo(g, A[0], A[1], R * 0.14, VERDE, 0.8 * fade); }
  }
  g.restore();
  // el borde de luz del aire
  g.save(); g.globalCompositeOperation = "lighter";
  const ag = g.createRadialGradient(V.cx, V.cy, R * 0.96, V.cx, V.cy, R * 1.06);
  ag.addColorStop(0, "rgba(120,190,255,0)"); ag.addColorStop(0.5, "rgba(120,190,255,0.5)"); ag.addColorStop(1, "rgba(120,190,255,0)");
  g.fillStyle = ag; g.beginPath(); g.arc(V.cx, V.cy, R * 1.06, 0, 6.2832); g.fill(); g.restore();
  // ciudades de las puntas del Atlántico, al acercarse
  const nom = su(tr(t, Tcru - 0.5, Tcru - 0.1));
  if (nom > 0) {
    const A = apantalla(V, vec(...C.ny)), B = apantalla(V, vec(...C.bude));
    k.etiqueta(g, A[0] - 90, A[1] + 40, "América", "184,255,190", nom, 40);
    k.etiqueta(g, B[0] - 130, B[1] + 40, "Europa", "184,255,190", nom, 40);
  }
  // el satélite con su hilillo (lo poco que va por el cielo)
  const as = su(tr(t, T7 + 0.4, T7 + 1)) * (1 - su(tr(t, T8, T8 + 0.4)));
  if (as > 0) {
    const sx = 840, sy = 520;
    g.save(); g.globalAlpha = as; g.setLineDash([6, 14]); g.strokeStyle = "rgba(255,220,150,0.6)"; g.lineWidth = 2; g.beginPath(); g.moveTo(sx, sy); g.lineTo(V.cx + 80, V.cy - R * 0.6); g.stroke(); g.setLineDash([]); g.restore();
    satelite(g, sx, sy, 22, -0.3, as);
  }
  // las cifras
  const n30 = Math.round(mez(1, 30, su(tr(t, Tesp0, Tesp1))));
  const a30 = su(tr(t, Tesp0, Tesp0 + 0.25)) * (1 - su(tr(t, Ttie + 0.4, T7 + 0.2)));
  k.pastilla(g, 540, 1640, `×${n30}`, "vueltas", "255,214,120", a30, 104);
  const a99 = su(tr(t, T99 - 0.15, T99 + 0.15)) * (1 - su(tr(t, T8, T8 + 0.3)));
  k.pastilla(g, 540, 1640, "99", "%", "120,255,170", a99, 150);
  const a600 = su(tr(t, T6 + 0.3, T6 + 0.55)) * (1 - su(tr(t, Tjun - 0.1, Tjun + 0.2)));
  k.pastilla(g, 540, 1640, "600", "cables", "200,250,255", a600, 104);
  const ad = su(tr(t, Tdec - 0.2, Tdec + 0.1));
  k.pastilla(g, 540, 1640, "0,05", "s", "120,255,170", ad, 120);
  velo(g, 0.4);
  if (process.env.SIN_MARCA !== "1") marcaDeAgua(g); // SIN_MARCA=1: para la portada
}

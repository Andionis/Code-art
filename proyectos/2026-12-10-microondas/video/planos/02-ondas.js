// «Atrás hay un tubo, el magnetrón, que dispara ondas invisibles, como las de la radio. Rebotan en las paredes de
// metal, como una pelota en una cancha cerrada, hasta que la comida se las traga.»
// El microondas por fuera, con una sola cámara.
// - «Atrás»: el microondas de tres cuartos; su carcasa se vuelve fantasma y se ve, a la derecha, el magnetrón.
// - «tubo»: la cámara se acerca al tubo. «magnetrón»: se enciende (el cobre al rojo, la antena cian).
// - «dispara ondas»: salen las ondas cian por el conducto y entran en la caja, una detrás de otra.
// - «radio»: de la antena salen anillos, como los de una antena de radio.
// - «Rebotan»: la cámara sube hasta verlo desde arriba; las ondas rebotan de pared en pared con un chispazo; cada vez
//   más. «se las traga»: entran todas en la sopa, que se enciende. Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { bol, caja, carcasa, cocina, guia, magnetron, ondas, plato, puerta, remate, vapor, velo, MAG, NIVEL, ONDA, W } from "../mundo.js";

export const desde = "atras";
export const entrada = "corte";

const { suave: su, tramo: tr, claves } = k;
const f3 = v.frase(3), f4 = v.frase(4);
const T0 = f3.inicio, Ttubo = f3.t("tubo"), Tmag = f3.t("magnetron"), Tdis = f3.t("dispara"), Tradio = f3.t("radio");
const Treb = f4.t("rebotan"), Tpel = f4.t("pelota"), Ttraga = f4.t("traga"), Tfin = f4.fin;
const SALE = Tdis + 0.2;
export const momentos = { enciende: Tmag, dispara: SALE, radio: Tradio, traga: Ttraga + 0.05 };

const K = (lista) => [0, 1, 2].map((i) => claves(lista.map(([t, p]) => [t, p[i]])));
const POS = K([[T0, [4.6, 3.0, 6.0]], [Ttubo + 0.1, [4.5, 2.8, 5.4]], [Tmag + 0.4, [4.6, 2.3, 3.9]], [Tradio - 0.3, [4.8, 2.6, 4.6]], [Treb - 0.15, [5.2, 3.2, 6.0]], [Treb + 1.0, [0.0, 5.4, 2.4]], [Tfin, [0.0, 4.6, 1.9]]]);
const MIR = K([[T0, [0.6, -0.1, -0.2]], [Ttubo + 0.1, [0.8, 0.0, -0.2]], [Tmag + 0.4, [1.7, 0.35, -0.4]], [Tradio - 0.3, [1.3, 0.3, -0.4]], [Treb - 0.15, [0.7, 0.0, -0.2]], [Treb + 1.0, [0.0, -1.0, -0.15]], [Tfin, [0.0, -1.0, -0.1]]]);
const camara = (t) => k.mira(POS.map((f) => f(t)), MIR.map((f) => f(t)));

export function dibuja(g, t) {
  const cam = camara(t);
  cocina(g, cam);
  const fantasma = su(tr(t, T0 + 0.15, Ttubo + 0.2));
  const arriba = su(tr(t, Treb - 0.1, Treb + 0.7));
  const enciende = su(tr(t, Tmag - 0.05, Tmag + 0.35));
  const comio = su(tr(t, Ttraga - 0.05, Ttraga + 0.35));
  caja(g, cam, { paredes: arriba > 0.5 ? [0, 1, 3, 4] : [0, 1, 3], sinMica: arriba > 0.5 });
  plato(g, cam, t);
  bol(g, cam, t, { hierve: 0.35 + 0.5 * comio, caliente: 0.6 + 0.4 * comio });
  vapor(g, cam, t, 0.45 + 0.4 * comio, 1.6);
  // la sopa se enciende al tragarse las ondas
  if (comio > 0) {
    const S = k.proyecta(cam, [0, NIVEL, 0]);
    if (S) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, S.x, S.y, (F() * 1.6) / S.z, ONDA, 0.7 * k.pulso(t, Ttraga + 0.1, 0.18)); k.brillo(g, S.x, S.y, (F() * 1.8) / S.z, "255,150,60", 0.5 * comio); g.restore(); }
  }
  // la pared derecha de la caja, vista por fuera: un vidrio fantasma con la tapa de mica
  if (arriba < 1) paredDerecha(g, cam, 1 - arriba);
  if (arriba < 1) { g.save(); g.globalAlpha *= 1 - arriba; magnetron(g, cam, t, enciende); g.restore(); }
  guia(g, cam, 1 - arriba);
  // las ondas en el conducto: de la antena a la mica
  if (t > SALE - 0.15) conducto(g, cam, t, (1 - arriba) * su(tr(t, SALE - 0.15, SALE + 0.1)));
  ondas(g, cam, t, { sale: SALE, cada: 0.42, n: 12, traga: Ttraga });
  // los anillos de radio que salen de la antena
  anillos(g, cam, t);
  // la carcasa: sólida, se vuelve fantasma; desde arriba, se va
  g.save(); g.globalAlpha *= 1 - 0.97 * fantasma;
  puerta(g, cam, t, { reloj: 1 - fantasma });
  g.restore();
  carcasa(g, cam, 1 - 0.9 * fantasma, 1 - arriba);
  velo(g, 0.45);
  remate(g, t);
}
const F = () => k.F;

function paredDerecha(g, cam, al) {
  const P = [[W, -1.15, -1.6], [W, -1.15, 1.6], [W, 1.15, 1.6], [W, 1.15, -1.6]].map((p) => k.proyecta(cam, p));
  if (P.some((p) => !p)) return;
  g.save(); g.globalAlpha *= al;
  g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath();
  g.fillStyle = "rgba(255,190,120,0.12)"; g.fill(); g.strokeStyle = "rgba(255,220,180,0.5)"; g.lineWidth = 2; g.stroke();
  const M = [[W, 0.5, -0.75], [W, 0.5, 0.05], [W, 1.0, 0.05], [W, 1.0, -0.75]].map((p) => k.proyecta(cam, p));
  g.beginPath(); M.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath();
  g.fillStyle = "rgba(200,160,110,0.7)"; g.fill();
  g.restore();
}

// Las ondas que recorren el conducto, de la antena (abajo, a la derecha) a la mica: una línea ondulada que avanza.
function conducto(g, cam, t, al) {
  if (al <= 0) return;
  const A = [MAG[0], 0.95, MAG[2]], B = [MAG[0], 1.03, MAG[2]], C = [W + 0.02, 1.03, MAG[2]], D2 = [W + 0.02, 0.75, MAG[2]];
  const camino = [A, B, C, D2], pts = [];
  for (let i = 0; i < camino.length - 1; i++) for (let j = 0; j < 14; j++) { const p = k.proyecta(cam, k.mezV(camino[i], camino[i + 1], j / 14)); if (p) pts.push(p); }
  if (pts.length < 3) return;
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  const r = (k.F * 0.035) / pts[0].z;
  for (const [w, c] of [[r * 3, `rgba(${ONDA},${0.25 * al})`], [r, `rgba(${ONDA},${0.8 * al})`], [r * 0.35, `rgba(235,255,255,${al})`]]) {
    g.strokeStyle = c; g.lineWidth = w; g.beginPath();
    pts.forEach((p, j) => { const o = Math.sin(j * 1.1 - t * 28) * r * 1.4; j ? g.lineTo(p.x + o, p.y + o * 0.5) : g.moveTo(p.x + o, p.y); });
    g.stroke();
  }
  g.restore();
}

// Anillos que se abren desde la antena en «radio», como los de una antena de radio.
function anillos(g, cam, t) {
  const A = k.proyecta(cam, [MAG[0], 1.05, MAG[2]]);
  if (!A) return;
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 4; i++) {
    const t0 = Tradio - 0.25 + i * 0.22, u = tr(t, t0, t0 + 0.9);
    if (u <= 0 || u >= 1) continue;
    const r = (k.F * (0.3 + 2.6 * k.entra(u))) / A.z;
    g.strokeStyle = `rgba(${ONDA},${0.75 * (1 - u)})`; g.lineWidth = Math.max(2, (k.F * 0.05) / A.z * (1 - u));
    for (const s of [-1, 1]) { g.beginPath(); g.arc(A.x, A.y, r, s > 0 ? -0.9 : Math.PI - 0.9, s > 0 ? 0.9 : Math.PI + 0.9); g.stroke(); }
  }
  g.restore();
}

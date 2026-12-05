// «Si le escribes a tu amigo que vive al lado, ¿tu mensaje también da la vuelta? Sí: aunque esté a tres metros, no
// va directo a su celular. Primero viaja por el aire hasta tu wifi o la antena más cercana.»
// La calle de noche, con una sola cámara.
// - Fotograma 0: el comentario arriba; dos casas pegadas; la burbuja verde sale de tu ventana hacia la de al lado…
//   y en «vuelta» se tuerce y sale disparada al cielo.
// - «Sí»: el comentario se va; «tres metros»: la cota «3 m» entre las ventanas; «no va directo»: una línea recta de
//   ventana a ventana, tachada.
// - «Primero viaja por el aire»: la burbuja sale otra vez, con las ondas del wifi; la cámara se aleja y sube con ella
//   hasta la antena de la loma; en «antena», la antena la atrapa y brilla. Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { burbuja, VERDE } from "#piezas/burbuja-chat.js";
import { calle, comentario, camino2D, aPantalla, velo, VENT_A, VENT_B, ANTENA } from "../mundo.js";

export const desde = 0;
const { suave: su, tramo: tr, mez, pulso } = k;
const f1 = v.frase(1), f2 = v.frase(2), f3 = v.frase(3);
const Tvue = f1.t("vuelta"), Tsi = f2.inicio, Ttres = f2.t("tres"), Tno = f2.t("no"), Tdir = f2.t("directo");
const T3 = f3.inicio, Taire = f3.t("aire"), Tant = f3.t("antena"), Tfin = v.frase(4).inicio;
export const momentos = { sale: 0.15, vuelta: Tvue, tres: Ttres, directo: Tdir, sale2: T3 + 0.05, antena: Tant };

const cam = camino2D([[0, [1, 540, 1080]], [Tsi + 0.1, [1, 540, 1080]], [Ttres + 0.2, [1.15, 550, 1170]], [T3 + 0.3, [1.12, 550, 1170]], [Tant - 0.25, [0.62, 1100, 950]], [Tfin, [0.62, 1100, 950]]]);

// la primera burbuja: sale, va hacia la ventana de al lado y en «vuelta» se va al cielo
function burbuja1(t) {
  const u = su(tr(t, 0.15, Tvue - 0.05)), arriba = k.sale(tr(t, Tvue - 0.05, Tvue + 0.6));
  const x = mez(VENT_A[0] + 40, 600, u) + 120 * arriba, y = mez(VENT_A[1], 1120, u) - 1700 * arriba;
  return [x, y, k.entra(tr(t, 0.05, 0.45)), arriba];
}
// la segunda: sale con el wifi y vuela hasta la antena
const P0 = [VENT_A[0] + 40, VENT_A[1]], P1 = [900, 300], P2 = [ANTENA[0], ANTENA[1] + 90];
function burbuja2(t) {
  const u = k.claves([[T3 + 0.05, 0], [Taire, 0.18], [Tant, 1]])(t);
  const x = (1 - u) ** 2 * P0[0] + 2 * u * (1 - u) * P1[0] + u * u * P2[0], y = (1 - u) ** 2 * P0[1] + 2 * u * (1 - u) * P1[1] + u * u * P2[1];
  return [x, y, k.entra(tr(t, T3, T3 + 0.35)) * (1 - su(tr(t, Tant - 0.05, Tant + 0.2))), u];
}

// ondas que salen de un punto (pantalla): anillos que se abren
function ondas(g, x, y, t, t0, dur, tam, color = "120,230,255") {
  for (let i = 0; i < 3; i++) {
    const u = (t - t0 - i * 0.22) / 0.9; if (u < 0 || u > 1 || t > t0 + dur) continue;
    g.strokeStyle = `rgba(${color},${0.8 * (1 - u)})`; g.lineWidth = 6;
    g.beginPath(); g.arc(x, y, 30 + u * tam, -2.4, -0.7); g.stroke();
  }
}

export function dibuja(g, t) {
  const c = cam(t);
  const luzAnt = pulso(t, Tant + 0.1, 0.35);
  calle(g, c, t, { luzAntena: luzAnt });
  const Z = c[0];
  comentario(g, 1 - su(tr(t, Tsi, Tsi + 0.4)));
  // la primera burbuja (encima del comentario)
  if (t < Tvue + 0.7) {
    const [x, y, s, arriba] = burbuja1(t), P = aPantalla(c, x, y);
    // su estela al subir
    if (arriba > 0) for (let i = 1; i < 10; i++) { const q = burbuja1(t - i * 0.025), Q = aPantalla(c, q[0], q[1]); k.brillo(g, Q[0], Q[1], 160 * (1 - i / 10), VERDE, 0.5); }
    burbuja(g, P[0], P[1], 340 * Z * s, { brillo: 1 + 0.8 * pulso(t, Tvue, 0.15), giro: -0.05 - 0.4 * arriba });
  }
  // la cota de 3 m y la línea directa, tachada
  const ac = su(tr(t, Ttres - 0.15, Ttres + 0.15)) * (1 - su(tr(t, T3, T3 + 0.35)));
  if (ac > 0) {
    const A = aPantalla(c, VENT_A[0] + 85, 1100), B = aPantalla(c, VENT_B[0] - 85, 1100);
    g.save(); g.globalAlpha = ac; g.strokeStyle = "#ffffff"; g.lineWidth = 6;
    g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke();
    for (const [p, s] of [[A, 1], [B, -1]]) { g.beginPath(); g.moveTo(p[0] + s * 24, p[1] - 16); g.lineTo(p[0], p[1]); g.lineTo(p[0] + s * 24, p[1] + 16); g.stroke(); g.beginPath(); g.moveTo(p[0], p[1] - 30); g.lineTo(p[0], p[1] + 30); g.stroke(); }
    g.restore();
    k.pastilla(g, (A[0] + B[0]) / 2, A[1] - 90, "3", "m", "255,255,255", ac, 80);
  }
  const al = su(tr(t, Tno - 0.1, Tno + 0.3)) * (1 - su(tr(t, T3, T3 + 0.35)));
  if (al > 0) {
    const A = aPantalla(c, VENT_A[0] + 80, VENT_A[1]), B = aPantalla(c, VENT_B[0] - 80, VENT_B[1]);
    const u = k.entra(tr(t, Tno - 0.1, Tno + 0.35));
    g.save(); g.globalAlpha = al; g.setLineDash([26, 18]); g.strokeStyle = `rgb(${VERDE})`; g.lineWidth = 9;
    g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(mez(A[0], B[0], u), mez(A[1], B[1], u)); g.stroke(); g.setLineDash([]);
    const x = k.entra(tr(t, Tdir - 0.05, Tdir + 0.15)), mx = (A[0] + B[0]) / 2, my = A[1], r = 70 * x;
    if (x > 0) { g.strokeStyle = "#ff3b30"; g.lineWidth = 18; g.lineCap = "round"; g.beginPath(); g.moveTo(mx - r, my - r); g.lineTo(mx + r, my + r); g.moveTo(mx + r, my - r); g.lineTo(mx - r, my + r); g.stroke(); }
    g.restore();
  }
  // la segunda burbuja: el wifi, el vuelo y la antena
  if (t >= T3) {
    const W = aPantalla(c, VENT_A[0], VENT_A[1] - 90);
    g.save(); ondas(g, W[0], W[1], t, T3, 1.6, 180 * Z); g.restore();
    const [x, y, s, u] = burbuja2(t), P = aPantalla(c, x, y);
    for (let i = 1; i < 8 && s > 0.05; i++) { const q = burbuja2(t - i * 0.03), Q = aPantalla(c, q[0], q[1]); k.brillo(g, Q[0], Q[1], 120 * (1 - i / 8), VERDE, 0.45 * s); }
    burbuja(g, P[0], P[1], 340 * Z * s * (1 + 0.6 * Math.sin(Math.PI * u)), { brillo: 1.1, al: s > 0.02 ? 1 : 0, giro: 0.1 * Math.sin(t * 4) });
    const A = aPantalla(c, ANTENA[0], ANTENA[1] - 30);
    g.save(); ondas(g, A[0], A[1], t, Tant + 0.05, 0.9, 260, "37,211,102"); g.restore();
  }
  velo(g, 0.4);
}

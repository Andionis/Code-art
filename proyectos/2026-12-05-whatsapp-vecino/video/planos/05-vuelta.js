// «…volver a la casa de al lado. Todo eso, en menos de un segundo.»
// Otro sitio: la calle de noche otra vez (la del principio). Corte en «volver».
// - «volver»: la burbuja cae del cielo con su estela y entra por la ventana de al lado, que se enciende con un fogonazo.
// - «Todo eso»: la cámara se aleja y se dibuja el camino entero: sale de tu ventana, sube y se pierde por arriba, y
//   baja a la de tu amigo.
// - «segundo»: «menos de 1 s». Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { burbuja, VERDE } from "#piezas/burbuja-chat.js";
import { calle, camino2D, aPantalla, velo, VENT_A, VENT_B } from "../mundo.js";

const f7 = v.frase(7), f8 = v.frase(8);
export const desde = (vz) => vz.frase(7).t("volver");
const { suave: su, tramo: tr, mez, pulso } = k;
const Tvol = f7.t("volver"), T8 = f8.inicio, Tseg = f8.t("segundo"), Tfin = v.frase(9).inicio;
const Tlle = Tvol + 0.7;
export const momentos = { cae: Tvol + 0.1, llega: Tlle, camino: T8 + 0.05, segundo: Tseg };

const cam = camino2D([[Tvol, [1.05, 560, 1060]], [Tlle + 0.3, [1.05, 560, 1080]], [T8, [1.05, 560, 1080]], [T8 + 0.9, [0.6, 550, 760]], [Tfin, [0.58, 550, 750]]]);
// la caída: desde muy arriba hasta la ventana de al lado
const cae = (t) => { const u = k.sale(tr(t, Tvol, Tlle)) * 0.35 + su(tr(t, Tvol, Tlle)) * 0.65; return [mez(860, VENT_B[0], u), mez(60, VENT_B[1], u)]; };
// el camino entero: de tu ventana, arriba (muy lejos) y a la de tu amigo
const A = VENT_A, B = VENT_B, C1 = [-500, -2600], C2 = [1600, -2600];
const camino = (u) => { const w = 1 - u; return [w ** 3 * A[0] + 3 * w * w * u * C1[0] + 3 * w * u * u * C2[0] + u ** 3 * B[0], w ** 3 * A[1] + 3 * w * w * u * C1[1] + 3 * w * u * u * C2[1] + u ** 3 * B[1]]; };

export function dibuja(g, t) {
  const c = cam(t), Z = c[0];
  const luzB = t < Tlle ? 0.25 : mez(0.25, 1, k.entra(tr(t, Tlle, Tlle + 0.25)));
  calle(g, c, t, { luzA: 1, luzB });
  // el fogonazo al llegar
  const fl = pulso(t, Tlle + 0.05, 0.18);
  if (fl > 0.01) { const P = aPantalla(c, ...VENT_B); k.brillo(g, P[0], P[1], 700 * Z, VERDE, fl); }
  // la caída
  if (t < Tlle + 0.05) {
    for (let i = 1; i < 12; i++) { const q = cae(t - i * 0.03), Q = aPantalla(c, ...q); k.brillo(g, Q[0], Q[1], 150 * (1 - i / 12) * Z, VERDE, 0.5); }
    const P = aPantalla(c, ...cae(t)), enc = 1 - 0.7 * su(tr(t, Tlle - 0.15, Tlle));
    burbuja(g, P[0], P[1], 300 * Z * enc, { brillo: 1.3, al: 1 - su(tr(t, Tlle - 0.05, Tlle + 0.05)), giro: 0.15 });
  }
  // el camino entero
  const u = su(tr(t, T8 + 0.05, T8 + 1.1));
  if (u > 0) {
    g.save(); g.lineCap = "round"; g.shadowColor = `rgba(${VERDE},0.9)`; g.shadowBlur = 22;
    g.strokeStyle = `rgba(${VERDE},0.95)`; g.lineWidth = 9; g.setLineDash([2, 22]); g.lineDashOffset = -t * 120;
    g.beginPath();
    for (let i = 0; i <= 80; i++) { const q = camino((u * i) / 80), P = aPantalla(c, ...q); i ? g.lineTo(P[0], P[1]) : g.moveTo(P[0], P[1]); }
    g.stroke(); g.restore();
    const q = camino(u), P = aPantalla(c, ...q); k.brillo(g, P[0], P[1], 120, VERDE, 0.9 * (1 - u * 0.5));
  }
  // menos de 1 s
  const al = k.entra(tr(t, Tseg - 0.35, Tseg + 0.05));
  if (al > 0) k.pastilla(g, 540, 1680, "menos de 1", "s", VERDE, al, 110);
  velo(g, 0.45);
}

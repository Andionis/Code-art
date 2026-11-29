// «Así, más que todo el Sol queda metido en una bola de unos veinte...»
// El espacio otra vez: la bolita azul (la estrella de neutrones) y, encima, el Sol enorme.
// - Fotograma 0: el Sol grande, hirviendo, y debajo la bolita azul que gira.
// - «más que todo el Sol»: el Sol se aprieta y baja girando hasta meterse entero dentro de la bolita, que destella en
//   «metido». La bolita gira y late hasta el corte a «kilómetros».
import * as k from "#kit";
import { v } from "#voz";

export const desde = "asi";

const { suave: su, tramo: tr, mez, sale } = k;
const f9 = v.frase(9);
const T0 = f9.inicio, Tmas = f9.t("mas"), Tsol = f9.t("sol"), Tmet = f9.t("metido"), Tkm = f9.t("kilometros");
export const entra = Tmet + 0.1;                           // el Sol acaba dentro (para el sonido)

const B = [540, 1180], RB = 90;
const S0 = [540, 720], RS = 300;
const cielo = k.cielo(14, 2200, [0, 0, -200], 700, 40);
const cam = k.mira([0, 0, 30], [0, 0, 0]);

export function dibuja(g, t) {
  const camT = k.mira([0, 0, 30 - 3 * su(tr(t, entra, Tkm))], [0, 0, 0]);
  k.fondo(g, camT);
  k.estrellas(g, camT, null, cielo);
  // el Sol se aprieta y cae dentro de la bolita, girando
  const u = su(tr(t, Tmas - 0.1, entra));
  if (u < 1) {
    const r = RS * mez(1, 0.05, sale(u) * 0.6 + u * 0.4);
    const x = mez(S0[0], B[0], u * u), y = mez(S0[1], B[1], u * u);
    k.estrella(g, "amarilla", x, y, r, t * 0.4 + u * 6, 0.3 * u);
    k.etiqueta(g, x + r * 0.45, y + r * 0.8, "el Sol", "255,214,110", 1 - tr(t, Tsol + 0.2, Tsol + 0.5), 50);
  }
  // la bolita azul: crece un poco y destella cuando el Sol entra
  const late = k.pulso(t, entra + 0.05, 0.22);
  const rb = RB * (1 + 0.25 * su(tr(t, entra - 0.2, entra + 0.3)));
  k.brillo(g, B[0], B[1], rb * 10, "azul", 0.75 + 0.25 * late);
  k.estrella(g, "azul", B[0], B[1], rb, t * 2.2, 0.4 + 0.8 * late);
  k.brillo(g, B[0], B[1], rb * 5, "amarilla", 0.9 * late);
}
